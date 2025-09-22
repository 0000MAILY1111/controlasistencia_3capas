export class Clase  {
    public id: number;
    public fecha: Date;
    public horaInicio: string
    public horaFin: string
    public estado: boolean;

    constructor(
        id: number,
        fechaClase: Date,
        horaInicio: string,
        horaFin: string,
        estado: boolean = true
        
    ) {
        this.id = id;
        this.fecha = fechaClase;
        this.horaInicio = horaInicio;
        this.horaFin = horaFin;
        this.estado = true; 
    }

    public finalizarClase(): void {
        this.estado = false;
    }

}