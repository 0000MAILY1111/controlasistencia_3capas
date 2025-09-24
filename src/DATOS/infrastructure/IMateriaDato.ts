import { Materia } from "../Materia";


export interface IMateriaDato {
    obtenerTodos(): Promise<Materia[]>;
    obtenerPorId(id: number): Promise<Materia | null>;
}
