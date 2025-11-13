
export class RelArticuloCliente {
    idRelArticuloCliiente: number=0;
    idCatCliente!: number;
    idCatArticulo!: number;
    cantidad?: number=0;
    totalPrecio?: number;
    idUsuarioCreacion?: number;
    fechaCreacion?: Date;
    idUsuarioModificacion?: number=0;
    fechaModificacion?: Date;
    activo?: boolean;
    descripcion?: string='';
    sucursal?: string = ''; 
    imagen?: string = ''; 
}