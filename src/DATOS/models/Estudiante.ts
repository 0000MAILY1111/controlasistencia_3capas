export class Estudiante extends EntidadBase {
    public registro: string;
    public nombre: string;
    public apellidoPaterno: string;
    public apellidoMaterno?: string;
    public correo?: string;
    public telefono?: string;
    public fechaIngreso: Date;
    public estado: EstadoEstudiante;

    constructor(
        id: number,
        registro: string,
        nombre: string,
        apellidoPaterno: string,
        fechaIngreso: Date,
        apellidoMaterno?: string,
        correo?: string
    ) {
        super(id);
        this.registro = registro;
        this.nombre = nombre;
        this.apellidoPaterno = apellidoPaterno;
        this.apellidoMaterno = apellidoMaterno;
        this.correo = correo;
        this.fechaIngreso = fechaIngreso;
        this.estado = EstadoEstudiante.ACTIVO;
    }

    public obtenerNombreCompleto(): string {
        return `${this.nombre} ${this.apellidoPaterno} ${this.apellidoMaterno || ''}`.trim();
    }
}