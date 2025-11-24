import { AsistenciaTemplate } from './AsistenciaTemplate';

/**
 * Implementación concreta del patrón Template Method
 * Registra asistencia de forma MANUAL
 * El docente o encargado ingresa manualmente los datos
 */
export class registroManual extends AsistenciaTemplate {
    // Datos capturados manualmente
    private datosEstudiantes: number[];

    constructor(tabla: number) {
        super(tabla);
        this.datosEstudiantes = [];
    }

    /**
     * Implementación específica - Obtener estudiante de forma manual
     * El usuario selecciona o ingresa el ID del estudiante
     * @returns Promise<number> - ID del estudiante
     */
    protected async obtenerEstudiante(): Promise<number> {
        try {
            console.log('[registroManual] Obteniendo estudiante de forma manual...');
            
            // En una implementación real, aquí se capturaría la entrada del usuario
            // Por ejemplo, desde un formulario web o interfaz de consola
            
            // Simulación: obtener de una lista de estudiantes capturados
            if (this.datosEstudiantes.length > 0) {
                const estudianteId = this.datosEstudiantes[0];
                console.log(`[registroManual] Estudiante seleccionado manualmente: ${estudianteId}`);
                return estudianteId;
            }

            // Simulación de entrada manual
            const estudianteId = Math.floor(Math.random() * 1000) + 1;
            console.log(`[registroManual] Estudiante ingresado manualmente: ${estudianteId}`);
            
            return estudianteId;
        } catch (error) {
            console.error('[registroManual] Error al obtener estudiante:', error);
            return -1;
        }
    }

    /**
     * Implementación específica - Obtener clase de forma manual
     * El usuario selecciona la clase desde una lista o ingresa el ID
     * @returns Promise<number> - ID de la clase
     */
    protected async obtenerClase(): Promise<number> {
        try {
            console.log('[registroManual] Obteniendo clase de forma manual...');
            
            // En una implementación real, esto vendría de un selector de clases
            // o de un campo de entrada en un formulario
            
            // Simulación de selección manual de clase
            const claseId = this.tabla; // Usamos la tabla como referencia
            console.log(`[registroManual] Clase seleccionada manualmente: ${claseId}`);
            
            return claseId;
        } catch (error) {
            console.error('[registroManual] Error al obtener clase:', error);
            return -1;
        }
    }

    /**
     * Implementación específica - Obtener materia de forma manual
     * El usuario selecciona la materia desde una lista desplegable
     * @returns Promise<number> - ID de la materia
     */
    protected async obtenerMateria(): Promise<number> {
        try {
            console.log('[registroManual] Obteniendo materia de forma manual...');
            
            // En una implementación real, esto vendría de un select/dropdown
            // con todas las materias disponibles
            
            // Simulación de selección manual de materia
            const materiaId = Math.floor(Math.random() * 50) + 1;
            console.log(`[registroManual] Materia seleccionada manualmente: ${materiaId}`);
            
            return materiaId;
        } catch (error) {
            console.error('[registroManual] Error al obtener materia:', error);
            return -1;
        }
    }

    /**
     * Método adicional específico de registro manual TEMPLATE METHOD
     * Permite agregar datos de estudiantes a la lista
     * @param datosEstudiantes - Array con IDs de estudiantes
     * @returns number - Cantidad de estudiantes agregados
     */
    public obtenerDatosEstudiantes(datosEstudiantes: number[]): number {
        try {
            console.log(`[registroManual] Agregando ${datosEstudiantes.length} estudiantes...`);
            
            // Validar que los datos sean válidos
            const estudiantesValidos = datosEstudiantes.filter(id => id > 0);
            
            this.datosEstudiantes = [...this.datosEstudiantes, ...estudiantesValidos];
            
            console.log(`[registroManual] Total de estudiantes en lista: ${this.datosEstudiantes.length}`);
            
            return estudiantesValidos.length;
        } catch (error) {
            console.error('[registroManual] Error al obtener datos de estudiantes:', error);
            return 0;
        }
    }

    /**
     * Método adicional - Push de notificación para registro manual
     * Envía una notificación cuando se registra asistencia manualmente
     * @returns number - Código de resultado (0: éxito, -1: error)
     */
    public pushNotification(): number {
        try {
            console.log('[registroManual] Enviando notificación de registro manual...');
            
            // Aquí iría la lógica real de envío de notificación
            // Por ejemplo, usando un servicio de notificaciones push
            
            const notificacionEnviada = true; // Simulación
            
            if (notificacionEnviada) {
                console.log('[registroManual] Notificación enviada exitosamente');
                return 0;
            } else {
                console.warn('[registroManual] No se pudo enviar la notificación');
                return -1;
            }
        } catch (error) {
            console.error('[registroManual] Error al enviar notificación:', error);
            return -1;
        }
    }

    /**
     * Limpiar la lista de estudiantes
     */
    public limpiarDatosEstudiantes(): void {
        this.datosEstudiantes = [];
        console.log('[registroManual] Lista de estudiantes limpiada');
    }

    /**
     * Obtener la cantidad de estudiantes en la lista
     */
    public getCantidadEstudiantes(): number {
        return this.datosEstudiantes.length;
    }
}