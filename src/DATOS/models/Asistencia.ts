export class Asistencia extends EntidadBase {
    public claseId: number;
    public estudianteId: number;
    public fechaRegistro: Date;
    public horaRegistro: string;
    public metodoRegistro: MetodoRegistro;
    public estadoVerificado: boolean;
    public ipRegistro?: string;
    public latitud?: number;
    public longitud?: number;
    public observaciones?: string;

    constructor(
        id: number,
        claseId: number,
        estudianteId: number,
        metodoRegistro: MetodoRegistro = MetodoRegistro.QR
    ) {
        super(id);
        this.claseId = claseId;
        this.estudianteId = estudianteId;
        this.fechaRegistro = new Date();
        this.horaRegistro = new Date().toTimeString().slice(0, 8);
        this.metodoRegistro = metodoRegistro;
        this.estadoVerificado = false;
    }

    public verificarAsistencia(): void {
        this.estadoVerificado = true;
    }
}
