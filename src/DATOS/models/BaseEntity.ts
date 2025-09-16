export abstract class EntidadBase {
    public readonly id: number;
    public readonly fechaCreacion: Date;
    public readonly fechaActualizacion: Date;

    constructor(id: number) {
        this.id = id;
        this.fechaCreacion = new Date();
        this.fechaActualizacion = new Date();
    }
}