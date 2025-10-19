import { Component, ViewChild, OnInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { CdkTableModule } from '@angular/cdk/table';
import { Cliente } from '../../../models/cliente';
import { tap } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { ClienteService } from '../../../services/cliente-service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-lista-cliente',
  imports: [
    RouterLink,
    MatPaginator,
    MatTableModule,
    CdkTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './lista-cliente.html',
  styleUrl: './lista-cliente.css'
})
export class ListaCliente {

  ELEMENT_DATA: Cliente[] = []

  displayedColumns: string[] = ['id', 'nome', 'email', 'telefone', 'acoes'];
  dataSource = new MatTableDataSource<Cliente>(this.ELEMENT_DATA);

  @ViewChild(MatPaginator)
  paginator: MatPaginator = new MatPaginator;

  constructor(
    private service: ClienteService) { }

  ngOnInit(): void {
    this.findAll();
  }

  findAll() {
    this.service.findAll().pipe(tap((res: Cliente[]) => {
      this.ELEMENT_DATA = res
      this.dataSource = new MatTableDataSource<Cliente>(res);
      this.dataSource._updateChangeSubscription();
      this.dataSource.paginator = this.paginator;
    })).subscribe();

  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}
