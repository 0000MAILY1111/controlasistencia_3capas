import { Grupo } from "../Grupo";

export interface IGrupoDato {
    obtenerTodos(): Promise<Grupo[]>;
    obtenerPorId(id: number): Promise<Grupo | null>;
    crear(grupo: Omit<Grupo, 'id'>): Promise<Grupo>;
    actualizar(id: number, grupo: Partial<Omit<Grupo, 'id'>>): Promise<Grupo | null>;
    eliminar(id: number): Promise<boolean>;
}