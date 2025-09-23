
export interface IDocenteDato {
    obtenerTodos(): Promise<string[]>;
    obtenerPorId(id: number): Promise<string | null>;
    obtenerPorCodigo(codigo: string): Promise<string | null>;
    agregar(nombre: string): Promise<void>;
    eliminar(id: number): Promise<void>;
    actualizar(id: number, nombre: string): Promise<void>;
}
