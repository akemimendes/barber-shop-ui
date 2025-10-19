import { Cliente } from "./cliente";

export interface Agendamento{
    id?:any;
    clienteId:number;
    clienteNome?:string;
    clienteTelefone?:string;
    data:string;
    hora:Date;
}