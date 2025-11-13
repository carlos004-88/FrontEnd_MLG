export class CatClientes {
    idClientes: number=0;
    correo!: string;
    password!: string;
    nombre: number=0;
    apellidoPaterno!: string;
    apellidoMaterno!: string;
    direccion?: string = '';
    fechaCreacion?: Date;
    fechaModificacion?: Date;
    activo: boolean=true;
}