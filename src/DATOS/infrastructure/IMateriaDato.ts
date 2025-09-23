
export interface IMateriaDato {
    obtenerTodas(): Promise<string[]>;
    obtenerPorId(id: number): Promise<string | null>;
    agregar(nombre: string): Promise<void>;
    eliminar(id: number): Promise<void>;
    actualizar(id: number, nombre: string): Promise<void>;
}