export interface IRepositorioMateria extends IRepositorioBase<Materia> {
    buscarPorNombre(nombre: string): Promise<Materia[]>;
    obtenerPorEstado(estado: EstadoMateria): Promise<Materia[]>;
}