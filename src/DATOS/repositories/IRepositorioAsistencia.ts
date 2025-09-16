export interface IRepositorioAsistencia extends IRepositorioBase<Asistencia> {
    obtenerPorClase(claseId: number): Promise<Asistencia[]>;
    obtenerPorEstudiante(estudianteId: number): Promise<Asistencia[]>;
    verificarAsistenciaExistente(claseId: number, estudianteId: number): Promise<boolean>;
    obtenerEstadisticas(claseId: number): Promise<EstadisticasAsistencia>;
}