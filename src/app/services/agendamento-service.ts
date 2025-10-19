import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Agendamento } from '../models/agendamento';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/config';

@Injectable({
  providedIn: 'root'
})
export class AgendamentoService {
  constructor(private http: HttpClient) { }

  findAll(): Observable<Agendamento[]> {
    return this.http.get<Agendamento[]>(`${API_CONFIG.baseUrl}/agendamentos`);
  }

  findById(id: any): Observable<Agendamento> {
    return this.http.get<Agendamento>(`${API_CONFIG.baseUrl}/agendamentos/${id}`);
  }

  create(agendamento: Agendamento): Observable<Agendamento> {
    return this.http.post<Agendamento>(`${API_CONFIG.baseUrl}/agendamentos`, agendamento);
  }

  delete(id: any): Observable<Agendamento> {
    return this.http.delete<Agendamento>(`${API_CONFIG.baseUrl}/agendamentos/${id}`);
  }
}
