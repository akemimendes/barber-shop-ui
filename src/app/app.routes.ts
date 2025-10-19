import { Routes } from '@angular/router';
import { NovoCliente } from './components/cliente/novo-cliente/novo-cliente';
import { ListaCliente } from './components/cliente/lista-cliente/lista-cliente';
import { UpdateCliente } from './components/cliente/update-cliente/update-cliente';
import { DeleteCliente } from './components/cliente/delete-cliente/delete-cliente';
import { ListaAgendamento } from './components/agendamento/lista-agendamento/lista-agendamento';
import { NovoAgendamento } from './components/agendamento/novo-agendamento/novo-agendamento';
import { DeleteAgendamento } from './components/agendamento/delete-agendamento/delete-agendamento';

export const routes: Routes = [

     { path: '', component: ListaCliente },
     { path: 'cliente/create', component: NovoCliente },
     { path: 'cliente/delete/:id', component: DeleteCliente },
     { path: 'cliente/update/:id', component: UpdateCliente },

     { path: 'agendamento', component: ListaAgendamento },
     { path: 'agendamento/create/:id', component: NovoAgendamento },
     { path: 'agendamento/delete/:id', component: DeleteAgendamento },

];
