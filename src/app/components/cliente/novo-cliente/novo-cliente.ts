import { Component } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { Cliente } from '../../../models/cliente';
import { ToastrService } from 'ngx-toastr';
import { ClienteService } from '../../../services/cliente-service';
import { Router } from '@angular/router';
import { map } from 'rxjs';


@Component({
  selector: 'app-novo-cliente',
  imports: [
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatButtonModule,
  ],
  templateUrl: './novo-cliente.html',
  styleUrl: './novo-cliente.css'
})
export class NovoCliente {

  cliente: Cliente = {
    nome: '',
    email: '',
    telefone: ''
  }

  constructor(
    private service: ClienteService,
    private toast: ToastrService,
    private router: Router,
  ) { }

  nome: FormControl = new FormControl(null, Validators.minLength(3));
  email: FormControl = new FormControl(null, Validators.email);
  telefone: FormControl = new FormControl(null, Validators.minLength(8));

  create() {

    this.service.create(this.cliente).subscribe({
      next: (res) => {
        console.log('Cliente cadastrado com sucesso!', res);
        this.toast.success('Cliente cadastrado com sucesso', 'Cadastro');
        this.router.navigate(['/'])
      },
      error: (err) => {
        console.error('Erro ao cadastrar cliente:', err);

        const mensagem =
          err.error?.erro || 'Erro ao cadastrar cliente';

        this.toast.error(mensagem, 'Erro');
      },
      complete: () => {
        console.log('Requisição finalizada');
      }
    });
  }

  validaCampos() {
    return this.nome.valid
      && this.email.valid && this.telefone.valid
  }

  cancelar() {
    this.router.navigate(['/'])
  }

}
