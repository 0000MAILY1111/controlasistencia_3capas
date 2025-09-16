export class Docente extends EntidadBase {
    public codigoDocente: string;
    public nombre: string;
    public correo: string;
    public especialidad: string;
    public telefono?: string;
    public estado: EstadoDocente;

    constructor(
        id: number,
        codigoDocente: string,
        nombre: string,
        correo: string,
        especialidad: string,
        telefono?: string
    ) {
        super(id);
        this.codigoDocente = codigoDocente;
        this.nombre = nombre;
        this.correo = correo;
        this.especialidad = especialidad;
        this.telefono = telefono;
        this.estado = EstadoDocente.ACTIVO;
    }
}