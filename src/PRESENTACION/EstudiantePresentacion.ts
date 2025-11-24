import { Estudiante } from "../../DATOS/Estudiante";
import { IEstudianteRepositorio } from "../../DATOS/infrastructure/IEstudianteDato";

export class EstudiantePresentacion {
 constructor(private estudianteDato: IEstudianteRepositorio ) {}

    public async obtenerEstudiantes(): Promise<Estudiante[]> {
        return this.estudianteDato.obtenerTodos();
    }

    public async obtenerEstudiantePorId(id: number): Promise<Estudiante | null> {
        return this.estudianteDato.obtenerPorId(id);
    }

}