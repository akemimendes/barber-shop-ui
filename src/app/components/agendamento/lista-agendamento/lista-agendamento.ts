import { Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule, MatDatepickerInputEvent } from '@angular/material/datepicker';
import { MAT_DATE_FORMATS, DateAdapter, MAT_DATE_LOCALE } from '@angular/material/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { Agendamento } from '../../../models/agendamento';
import { forkJoin, map, Observable, switchMap } from 'rxjs';
import { of, tap } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { AgendamentoService } from '../../../services/agendamento-service';
import { ClienteService } from '../../../services/cliente-service';
import { CdkTableModule } from '@angular/cdk/table';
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
  selector: 'app-lista-agendamento',
  imports: [
    CommonModule,
    FormsModule,
    MatPaginator,
    MatTableModule,
    CdkTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatButtonModule,
    RouterLink,
  ],
  templateUrl: './lista-agendamento.html',
  styleUrl: './lista-agendamento.css',
  providers: [
    { provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE] },
    { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS },
  ],
})
export class ListaAgendamento {

  data: Date | null = new Date();

  ELEMENT_DATA: Agendamento[] = []

  displayedColumns: string[] = ['id', 'data', 'hora', 'cliente', 'telefone', 'acoes'];
  dataSource = new MatTableDataSource<Agendamento>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private service: AgendamentoService,
    private serviceCliente: ClienteService,
     private toast: ToastrService,
  ) { }

  ngOnInit(): void {
    this.findAll();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.filterPredicate = (data: Agendamento, filter: string) => {
      const dataMoment = moment(data.data, 'DD/MM/YYYY');
      const dataFormatted = dataMoment.format('YYYY-MM-DD').toLowerCase();
      return dataFormatted.includes(filter);
    };
  }

  adicionarCliente(agendamentos: Agendamento[]): Observable<Agendamento[]> {
    const requests = agendamentos.map(agendamento =>
      this.serviceCliente.findById(agendamento.clienteId).pipe(
        map(cliente => ({
          ...agendamento,
          clienteNome: cliente.nome,
          clienteTelefone: cliente.telefone
        }))
      )
    );

    return forkJoin(requests); // ✅ Retorna Observable<Agendamento[]>
  }


  findAll() {
    this.service.findAll().pipe(
      switchMap((res: Agendamento[]) => this.adicionarCliente(res)),
      tap((agendamentosComClientes: Agendamento[]) => {
        this.ELEMENT_DATA = agendamentosComClientes;
        this.dataSource.data = agendamentosComClientes;
        this.dataSource._updateChangeSubscription();
      })
    ).subscribe();
  }

  applyFilter(event: MatDatepickerInputEvent<moment.Moment>) {
    const selectedDate = event.value;

    if (!selectedDate || !selectedDate.isValid()) {
      this.dataSource.filter = '';
      return;
    }

    const filterValue = selectedDate.format('YYYY-MM-DD').toLowerCase();
    this.dataSource.filter = filterValue.trim();
  }

  delete(id:number){
    this.service.delete(id).subscribe({
      next: () => {
        console.log('Agendamento deletado com sucesso!');
        this.toast.success('Agendamento deletado com sucesso', 'Exclusão');
      },
      error: (err) => {
        console.error('Erro ao deletar Agendamento:', err);

        const mensagem =
          err.error?.erro || 'Erro ao deletar Agendamento';

        this.toast.error(mensagem, 'Erro');
      },
      complete: () => {
        console.log('Requisição finalizada');
        this.data = null;
        this.dataSource.filter = '';
        this.findAll();
      }
    });
  }
}

