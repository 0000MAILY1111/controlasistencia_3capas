import { Estudiante } from "DATOS/Estudiante";
import { IEstudianteRepositorio } from "DATOS/infrastructure/IEstudianteDato";



export class EstudiantePresentacion {
 constructor(private estudianteRepo: IEstudianteRepositorio) {}

    async todos(): Promise<Estudiante[]> {
        return await this.estudianteRepo.obtenerTodos();
    }

    async porId(id: number): Promise<Estudiante | null> {
        return await this.estudianteRepo.obtenerPorId(id);
    }


}