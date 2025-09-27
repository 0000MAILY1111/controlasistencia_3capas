import { Estudiante } from "../Estudiante";

export interface IEstudianteRepositorio {
    obtenerTodos(): Promise<Estudiante[]>;
    obtenerPorId(id: number): Promise<Estudiante | null>;
}