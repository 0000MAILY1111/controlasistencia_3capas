export class Clase extends EntidadBase {
    public grupoId: number;
    public docenteId: number;
    public fechaClase: Date;
    public horaInicio: string;
    public horaFin: string;
    public qrCodigo?: string;
    public qrExpiracion?: Date;
    public tema?: string;
    public observaciones?: string;
    public estado: EstadoClase;

    constructor(
        id: number,
        grupoId: number,
        docenteId: number,
        fechaClase: Date,
        horaInicio: string,
        horaFin: string,
        tema?: string
    ) {
        super(id);
        this.grupoId = grupoId;
        this.docenteId = docenteId;
        this.fechaClase = fechaClase;
        this.horaInicio = horaInicio;
        this.horaFin = horaFin;
        this.tema = tema;
        this.estado = EstadoClase.PROGRAMADA;
    }

    public generarCodigoQR(): void {
        this.qrCodigo = `QR_${this.id}_${Date.now()}`;
        this.qrExpiracion = new Date(Date.now() + (15 * 60 * 1000)); // 15 minutos
    }
}