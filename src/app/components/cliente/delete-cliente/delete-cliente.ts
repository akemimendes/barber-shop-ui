import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { Cliente } from '../../../models/cliente';
import { ClienteService } from '../../../services/cliente-service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-delete-cliente',
  imports: [
    CommonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    FormsModule,
    RouterModule,
  ],
  templateUrl: './delete-cliente.html',
  styleUrl: './delete-cliente.css'
})
export class DeleteCliente implements OnInit {

  carregado = false

  cliente: Cliente = {
    id: '',
    nome: '',
    email: '',
    telefone: '',
  }

  constructor(
    private service: ClienteService,
    private toast: ToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.cliente.id = this.route.snapshot.paramMap.get('id');
    this.findById();
  }

  findById(): void {
    this.service.findById(this.cliente.id).subscribe({
      next: (resposta) => {
        console.log('Cliente encontrado:', resposta);
        this.cliente = resposta;
        this.carregado = true;
        this.cd.detectChanges();
      },
      error: (err) => {
        this.toast.error(err.error?.erro || 'Cliente não encontrado', 'Erro');
        this.router.navigate(['/']);
      }
    });
  }

  delete(): void {
    this.service.delete(this.cliente.id).subscribe({
      next: () => {
        console.log('Cliente deletado com sucesso!');
        this.toast.success('Cliente deletado com sucesso', 'Exclusão');
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Erro ao deletar cliente:', err);

        const mensagem =
          err.error?.erro || 'Erro ao deletar cliente';

        this.toast.error(mensagem, 'Erro');
      },
      complete: () => {
        console.log('Requisição finalizada');
      }
    });
  }
}
