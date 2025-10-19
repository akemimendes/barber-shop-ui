import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { Cliente } from '../../../models/cliente';
import { ToastrService } from 'ngx-toastr';
import { ClienteService } from '../../../services/cliente-service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { map } from 'rxjs';


@Component({
  selector: 'app-update-cliente',
  imports: [
    CommonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    ReactiveFormsModule,
    RouterModule,

  ],
  templateUrl: './update-cliente.html',
  styleUrl: './update-cliente.css'
})
export class UpdateCliente implements OnInit {

  carregado = false

  cliente: Cliente = {
    id: '',
    nome: '',
    email: '',
    telefone: ''
  }

  nome: FormControl = new FormControl(null, Validators.minLength(3));
  email: FormControl = new FormControl(null, Validators.email);
  telefone: FormControl = new FormControl(null, Validators.minLength(3));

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
    this.service.findById(this.cliente.id).subscribe(resposta => {
      this.cliente = resposta;
      this.carregado = true;
      this.cd.detectChanges();
    })
  }

  update(): void {
    this.service.update(this.cliente).subscribe({
      next: (res) => {
        console.log('Cliente atualizado com sucesso!', res);
        this.toast.success('Cliente atualizado com sucesso', 'Atualização');
        this.router.navigate(['/'])
      },
      error: (err) => {
        console.error('Erro ao atualizar cliente:', err);

        const mensagem =
          err.error?.erro || 'Erro ao atualizar cliente';

        this.toast.error(mensagem, 'Erro');
      },
      complete: () => {
        console.log('Requisição finalizada');
      }
    });
  }


  validaCampos(): boolean {
    return this.nome.valid && this.email.valid && this.telefone.valid
  }
}
