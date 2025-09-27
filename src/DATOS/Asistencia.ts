export class Asistencia  {
    public claseId: number;
    public estudianteId: number;
    public fechaRegistro: Date;
    public horaRegistro: string;
    public qr_verificado?: string;
    
    constructor(
        id: number,
        claseId: number,
        estudianteId: number,
        qr_verificado?: string
    ) {
        this.claseId = claseId;
        this.estudianteId = estudianteId;
        this.fechaRegistro = new Date();
        this.horaRegistro = this.formatearHora(this.fechaRegistro);
        this.qr_verificado = qr_verificado;
    }

    private formatearHora(fecha: Date): string {
        const horas = fecha.getHours().toString().padStart(2, '0');
        const minutos = fecha.getMinutes().toString().padStart(2, '0');
        const segundos = fecha.getSeconds().toString().padStart(2, '0');
        return `${horas}:${minutos}:${segundos}`;
    }
}
