/**
 * Clase abstracta que implementa el patrón Template Method
 * Define el algoritmo general para registrar asistencia
 * Las subclases implementan los pasos específicos
 */
export abstract class AsistenciaTemplate {
    // Atributos
    protected tabla: number;

    constructor(tabla: number) {
        this.tabla = tabla;
    }

    /**
     * Método Template - Define el algoritmo general para registrar asistencia
     * Este es el método que no debe ser sobrescrito por las subclases
     * @returns number - ID o código de la asistencia registrada
     */
    public async registrarAsistencia(): Promise<number> {
        try {
            console.log(`[AsistenciaTemplate] Iniciando proceso de registro (tabla: ${this.tabla})...`);

            // Paso 1: Obtener estudiante
            const estudiante = await this.obtenerEstudiante();
            if (!estudiante) {
                console.error('[AsistenciaTemplate] No se pudo obtener el estudiante');
                return -1;
            }
            console.log(`[AsistenciaTemplate] Estudiante obtenido: ${estudiante}`);

            // Paso 2: Obtener clase
            const clase = await this.obtenerClase();
            if (!clase) {
                console.error('[AsistenciaTemplate] No se pudo obtener la clase');
                return -1;
            }
            console.log(`[AsistenciaTemplate] Clase obtenida: ${clase}`);

            // Paso 3: Obtener materia
            const materia = await this.obtenerMateria();
            if (!materia) {
                console.error('[AsistenciaTemplate] No se pudo obtener la materia');
                return -1;
            }
            console.log(`[AsistenciaTemplate] Materia obtenida: ${materia}`);

            // Paso 4: Registrar en base de datos o sistema
            const resultado = await this.guardarAsistencia(estudiante, clase, materia);
            
            if (resultado > 0) {
                console.log(`[AsistenciaTemplate] Asistencia registrada exitosamente. ID: ${resultado}`);
            } else {
                console.error('[AsistenciaTemplate] Error al guardar la asistencia');
            }

            return resultado;
        } catch (error) {
            console.error('[AsistenciaTemplate] Error en proceso de registro:', error);
            return -1;
        }
    }

    /**
     * Hook method - Obtener datos del estudiante
     * Debe ser implementado por las subclases según su método de captura
     * @returns Promise<number> - ID del estudiante
     */
    protected abstract obtenerEstudiante(): Promise<number>;

    /**
     * Hook method - Obtener datos de la clase
     * Debe ser implementado por las subclases según su método de captura
     * @returns Promise<number> - ID de la clase
     */
    protected abstract obtenerClase(): Promise<number>;

    /**
     * Hook method - Obtener datos de la materia
     * @returns Promise<number> - ID de la materia
     */
    protected abstract obtenerMateria(): Promise<number>;

    /**
     * Método concreto - Guardar la asistencia en el sistema
     * @param estudiante - ID del estudiante
     * @param clase - ID de la clase
     * @param materia - ID de la materia
     * @returns Promise<number> - ID de la asistencia registrada
     */
    protected async guardarAsistencia(
        estudiante: number,
        clase: number,
        materia: number
    ): Promise<number> {
        try {
            console.log(`[AsistenciaTemplate] Guardando asistencia - Estudiante: ${estudiante}, Clase: ${clase}, Materia: ${materia}`);
            
            const asistenciaId = Math.floor(Math.random() * 10000);
            
            return asistenciaId;
        } catch (error) {
            console.error('[AsistenciaTemplate] Error al guardar asistencia:', error);
            return -1;
        }
    }

    public getTabla(): number {
        return this.tabla;
    }

    
    public setTabla(tabla: number): void {
        this.tabla = tabla;
    }
}