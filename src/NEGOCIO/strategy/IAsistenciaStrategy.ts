/**
 * Interface del Patrón Strategy
 * Define el contrato que deben cumplir todas las estrategias de gestión de asistencia
 * Permite intercambiar algoritmos de obtención de datos de forma dinámica
 */
export interface IAsistenciaStrategy {
    /**
     * Obtener datos del estudiante
     * @returns Promise<number> - ID o código del estudiante obtenido
     */
    obtenerEstudiante(): Promise<number>;

    /**
     * Obtener datos de la clase
     * @returns Promise<number> - ID de la clase obtenida
     */
    obtenerClase(): Promise<number>;

    /**
     * Obtener datos de la materia
     * @returns Promise<number> - ID de la materia obtenida
     */
    obtenerMateria(): Promise<number>;

    /**
     * Obtener datos del grupo
     * @returns Promise<number> - ID del grupo obtenido
     */
    obtenerGrupo(): Promise<number>;
}