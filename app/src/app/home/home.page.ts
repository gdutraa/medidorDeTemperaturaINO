import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription, interval, startWith, switchMap } from 'rxjs';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton
} from '@ionic/angular';

import { ApiService, LeituraTemperatura } from '../services/api.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton
  ]
})
export class HomePage implements OnInit, OnDestroy {

  temperatura: number = 25;
  identificacao: string = 'Odilon';
  mensagem: string = '';

  ultimaLeitura: LeituraTemperatura | null = null;
  erroConsulta: string = '';

  private pollingSub?: Subscription;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.iniciarConsultaAutomatica();
  }

  ngOnDestroy() {
    this.pollingSub?.unsubscribe();
  }

  iniciarConsultaAutomatica() {
    this.pollingSub?.unsubscribe();

    const idLimpo = this.identificacao.trim();
    if (!idLimpo) {
      this.erroConsulta = 'Informe uma identificação válida.';
      return;
    }

    this.pollingSub = interval(10000)
      .pipe(
        startWith(0),
        switchMap(() => this.api.consultar(this.identificacao.trim()))
      )
      .subscribe({
        next: (dados) => {
          this.ultimaLeitura = dados;
          this.erroConsulta = '';
        },
        error: (erro) => {
          console.error('Erro ao consultar API:', erro);
          this.erroConsulta = 'Não foi possível obter a última temperatura.';
        }
      });
  }

  enviar() {
    if (this.temperatura < -40 || this.temperatura > 40) {
      this.mensagem = 'Temperatura inválida!';
      return;
    }

    const idLimpo = this.identificacao.trim();
    if (!idLimpo) {
      this.mensagem = 'Informe a identificação do dispositivo!';
      return;
    }

    this.api.enviar(idLimpo, this.temperatura)
      .subscribe({
        next: (resposta: any) => {
          this.mensagem = 'Enviado com sucesso! ID: ' + resposta.id;
          // Atualiza a leitura logo após enviar
          this.iniciarConsultaAutomatica();
        },
        error: (erro) => {
          console.error(erro);
          this.mensagem = 'Erro ao enviar dados.';
        }
      });
  }
}
