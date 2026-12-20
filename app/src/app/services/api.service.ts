import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LeituraTemperatura {
  id: number;
  identificacao: string;
  temperatura: number;
  ip: string;
  data_hora: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private url = 'https://api-atividade10.odiloncorrea.com/';

  constructor(private http: HttpClient) {}

  enviar(identificacao: string, temperatura: number): Observable<any> {
    return this.http.post(this.url, {
      identificacao,
      temperatura
    });
  }

  consultar(identificacao: string): Observable<LeituraTemperatura> {
    const params = new HttpParams().set('identificacao', identificacao);
    return this.http.get<LeituraTemperatura>(this.url, { params });
  }
}
