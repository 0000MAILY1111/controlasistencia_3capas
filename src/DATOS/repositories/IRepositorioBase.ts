export interface IRepositorioBase<T extends EntidadBase> {
    obtenerTodos(): Promise<T[]>;
    obtenerPorId(id: number): Promise<T | null>;
    crear(entidad: Omit<T, 'id' | 'fechaCreacion' | 'fechaActualizacion'>): Promise<T>;
    actualizar(id: number, entidad: Partial<T>): Promise<T | null>;
    eliminar(id: number): Promise<boolean>;
}