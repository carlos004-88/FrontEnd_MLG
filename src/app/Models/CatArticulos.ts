export class CatArticulos {
    idArticulos: number=0;
    descripcion!: string;
    codigo!: string;
    precio: number=0;
    imagen!: string;
    stock!: number;
    idUsuarioCreacion?: number=0;
    fechaCreacion?: Date;
    idUsuarioModificacion?: number;
    fechaModificacion?: Date;
    activo: boolean=true;
    idTienda: number = 0;
    sucursal?: string = '';
}