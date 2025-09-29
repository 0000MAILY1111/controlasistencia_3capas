import { Estudiante } from "../DATOS/Estudiante";
import { IEstudianteDato } from "../DATOS/infrastructure/IEstudianteDato";

export class EstudiantePresentacion {
    constructor(private estudianteDato: IEstudianteDato) {}

    public async obtenerEstudiantes(): Promise<Estudiante[]> {
        return this.estudianteDato.obtenerTodos();
    }

    public async obtenerEstudiantePorRegistro(registro: number): Promise<Estudiante | null> {
        return this.estudianteDato.obtenerPorRegistro(registro);
    }

    public async crearEstudiante(registro: number, apellido_paterno: string, apellido_materno: string, nombre: string, email?: string, telefono?: string, grupo?: string): Promise<Estudiante> {
        return this.estudianteDato.crear(registro, apellido_paterno, apellido_materno, nombre, email, telefono, grupo);
    }

    public async actualizarEstudiante(registro: number, apellido_paterno: string, apellido_materno: string, nombre: string): Promise<Estudiante | null> {
        return this.estudianteDato.actualizar(registro, apellido_paterno, apellido_materno, nombre);
    }

    public async eliminarEstudiante(registro: number): Promise<boolean> {
        return this.estudianteDato.eliminar(registro);
    }
}