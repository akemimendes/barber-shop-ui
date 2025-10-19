import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { ActivatedRoute, Router } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DATE_FORMATS, DateAdapter, MAT_DATE_LOCALE } from '@angular/material/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';

import { ToastrService } from 'ngx-toastr';

import { Agendamento } from '../../../models/agendamento';
import { AgendamentoService } from '../../../services/agendamento-service';
import { ClienteService } from '../../../services/cliente-service';
import { Cliente } from '../../../models/cliente';
import { tap } from 'rxjs';
import moment from 'moment';

// Formato DD/MM/YYYY
export const MY_DATE_FORMATS = {
  parse: {
    dateInput: 'DD/MM/YYYY',
  },
  display: {
    dateInput: 'DD/MM/YYYY',
    monthYearLabel: 'MM YYYY',
    dateA11yLabel: 'DD/MM/YYYY',
    monthYearA11yLabel: 'MM YYYY',
  },
};


@Component({
  selector: 'app-novo-agendamento',
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatDatepickerModule,
    MatSelectModule,
  ],
  templateUrl: './novo-agendamento.html',
  styleUrl: './novo-agendamento.css',
  providers: [
    { provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE] },
    { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS },
  ],
})
export class NovoAgendamento implements OnInit {

  carregado = false;
  dataCalendario = new Date();
  horariosDisponiveis: string[] = [];

 cliente: Cliente = {
     id: '',
     nome: '',
     email: '',
     telefone: '',
   }

  agendamento: Agendamento = {
    clienteId: 0,
    data: '',
    hora: new Date()
  }

  constructor(
    private service: AgendamentoService,
    private serviceCliente: ClienteService,
    private toast: ToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.gerarHorariosDisponiveis();
    this.carregarCliente();
  }

  carregarCliente() {
    this.agendamento.clienteId= Number(this.route.snapshot.paramMap.get('id')!);
    this.serviceCliente.findById(this.agendamento.clienteId).pipe(tap((res: Cliente) => {
      this.cliente = res
      this.carregado = true;
      this.cd.detectChanges();
    })).subscribe();
  }

  gerarHorariosDisponiveis() {
    const inicio = 8 * 60; // 08:00 em minutos
    const fim = 18 * 60;   // 18:00 em minutos
    const intervalo = 30;  // 30 minutos

    for (let minutos = inicio; minutos <= fim; minutos += intervalo) {
      const horas = Math.floor(minutos / 60);
      const mins = minutos % 60;
      const horaFormatada = `${this.pad(horas)}:${this.pad(mins)}`;
      this.horariosDisponiveis.push(horaFormatada);
    }
  }

  pad(num: number): string {
    return num < 10 ? '0' + num : num.toString();
  }



  create() {
    //tratar data
    const dataNova = new Date(this.dataCalendario);
    const dia = String(dataNova.getDate()).padStart(2, '0');
    const mes = String(dataNova.getMonth() + 1).padStart(2, '0'); // +1 porque janeiro é 0
    const ano = dataNova.getFullYear();
    const dataFormatada = `${dia}/${mes}/${ano}`;


    this.agendamento.data = dataFormatada;
    console.log('Agendamento cadastrado com sucesso!', this.agendamento)
    this.service.create(this.agendamento).subscribe({
      next: (res) => {
        console.log('Agendamento cadastrado com sucesso!', res);
        this.toast.success('Agendamento cadastrado com sucesso', 'Cadastro');
        this.router.navigate(['/'])
      },
      error: (err) => {
        console.error('Erro ao cadastrar agendamento:', err);

        const mensagem =
          err.error?.erro || 'Erro ao cadastrar agendamento';

        this.toast.error(mensagem, 'Erro');
      },
      complete: () => {
        console.log('Requisição finalizada');
      }
    });
  }



  cancelar() {
    this.router.navigate(['/'])
  }

}
