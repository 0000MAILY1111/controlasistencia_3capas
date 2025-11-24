import { AsistenciaTemplate } from './AsistenciaTemplate';

/**
 * Implementación concreta del patrón Template Method
 * Registra asistencia mediante código QR
 * Los estudiantes escanean un código QR para registrar su asistencia
 */
export class registroQR extends AsistenciaTemplate {
    // Datos obtenidos del escaneo del QR
    private datosQR: string | null;
    private datosEstudiantes: number[];

    constructor(tabla: number) {
        super(tabla);
        this.datosQR = null;
        this.datosEstudiantes = [];
    }

    /**
     * Implementación específica - Obtener estudiante desde código QR
     * El estudiante escanea su QR personal que contiene su ID
     * @returns Promise<number> - ID del estudiante extraído del QR
     */
    protected async obtenerEstudiante(): Promise<number> {
        try {
            console.log('[registroQR] Obteniendo estudiante desde código QR...');
            
            // Si ya hay estudiantes en la cola, procesar el primero
            if (this.datosEstudiantes.length > 0) {
                const estudianteId = this.datosEstudiantes.shift()!;
                console.log(`[registroQR] Estudiante obtenido del QR: ${estudianteId}`);
                return estudianteId;
            }

            // Si hay datos QR sin procesar, extraer el estudiante
            if (this.datosQR) {
                const estudianteId = this.extraerEstudianteDeQR(this.datosQR);
                console.log(`[registroQR] Estudiante extraído del QR: ${estudianteId}`);
                return estudianteId;
            }

            // Si no hay datos, simular escaneo de QR
            console.warn('[registroQR] No hay código QR disponible, simulando escaneo...');
            const estudianteId = Math.floor(Math.random() * 1000) + 1;
            console.log(`[registroQR] Estudiante simulado: ${estudianteId}`);
            
            return estudianteId;
        } catch (error) {
            console.error('[registroQR] Error al obtener estudiante desde QR:', error);
            return -1;
        }
    }

    /**
     * Implementación específica - Obtener clase desde código QR
     * El QR de la clase contiene el ID de la clase actual
     * @returns Promise<number> - ID de la clase extraído del QR
     */
    protected async obtenerClase(): Promise<number> {
        try {
            console.log('[registroQR] Obteniendo clase desde código QR...');
            
            // En una implementación real, el QR contendría información de la clase
            // Por ejemplo: QR_CLASE_123 -> ID: 123
            
            if (this.datosQR) {
                const claseId = this.extraerClaseDeQR(this.datosQR);
                console.log(`[registroQR] Clase extraída del QR: ${claseId}`);
                return claseId;
            }

            // Por defecto, usar la tabla como referencia de clase
            const claseId = this.tabla;
            console.log(`[registroQR] Clase obtenida (por defecto): ${claseId}`);
            
            return claseId;
        } catch (error) {
            console.error('[registroQR] Error al obtener clase desde QR:', error);
            return -1;
        }
    }

    /**
     * Implementación específica - Obtener materia desde código QR
     * El QR puede contener información de la materia asociada
     * @returns Promise<number> - ID de la materia extraído del QR
     */
    protected async obtenerMateria(): Promise<number> {
        try {
            console.log('[registroQR] Obteniendo materia desde código QR...');
            
            // En una implementación real, el QR contendría información de la materia
            // Por ejemplo: QR_MATERIA_45 -> ID: 45
            
            if (this.datosQR) {
                const materiaId = this.extraerMateriaDeQR(this.datosQR);
                console.log(`[registroQR] Materia extraída del QR: ${materiaId}`);
                return materiaId;
            }

            // Si no hay datos QR, generar basado en la tabla
            const materiaId = Math.floor(this.tabla / 10) + 1;
            console.log(`[registroQR] Materia obtenida (calculada): ${materiaId}`);
            
            return materiaId;
        } catch (error) {
            console.error('[registroQR] Error al obtener materia desde QR:', error);
            return -1;
        }
    }

    /**
     * Método adicional específico de registro QR
     * Captura y procesa datos de estudiantes desde múltiples escaneos QR
     * @param datosEstudiantes - Array con IDs de estudiantes escaneados
     * @returns number - Cantidad de estudiantes procesados
     */
    public obtenerDatosEstudiantes(datosEstudiantes: number[]): number {
        try {
            console.log(`[registroQR] Procesando ${datosEstudiantes.length} escaneos QR...`);
            
            // Validar que los datos sean válidos
            const estudiantesValidos = datosEstudiantes.filter(id => id > 0);
            
            // Agregar a la cola de estudiantes
            this.datosEstudiantes = [...this.datosEstudiantes, ...estudiantesValidos];
            
            console.log(`[registroQR] Total de estudiantes en cola: ${this.datosEstudiantes.length}`);
            
            return estudiantesValidos.length;
        } catch (error) {
            console.error('[registroQR] Error al procesar datos de estudiantes:', error);
            return 0;
        }
    }

    /**
     * Método adicional - Push de notificación para registro QR
     * Envía una notificación cuando se registra asistencia por QR
     * @returns number - Código de resultado (0: éxito, -1: error)
     */
    public pushNotification(): number {
        try {
            console.log('[registroQR] Enviando notificación de registro por QR...');
            
            // Aquí iría la lógica real de envío de notificación
            // Por ejemplo, notificar al estudiante que su asistencia fue registrada
            
            const notificacionEnviada = true; // Simulación
            
            if (notificacionEnviada) {
                console.log('[registroQR] Notificación enviada: "Tu asistencia ha sido registrada exitosamente"');
                return 0;
            } else {
                console.warn('[registroQR] No se pudo enviar la notificación');
                return -1;
            }
        } catch (error) {
            console.error('[registroQR] Error al enviar notificación:', error);
            return -1;
        }
    }

    /**
     * Método para establecer los datos capturados del QR
     * @param datosQR - String con los datos del código QR escaneado
     */
    public setDatosQR(datosQR: string): void {
        this.datosQR = datosQR;
        console.log('[registroQR] Datos QR establecidos');
    }

    /**
     * Método privado - Extraer ID de estudiante desde el código QR
     * @param datosQR - String con los datos del QR
     * @returns number - ID del estudiante
     */
    private extraerEstudianteDeQR(datosQR: string): number {
        try {
            // Formato esperado: "ESTUDIANTE:123" o similar
            const match = datosQR.match(/ESTUDIANTE:(\d+)/i);
            if (match && match[1]) {
                return parseInt(match[1], 10);
            }
            
            // Si no coincide el patrón, intentar extraer el primer número
            const numMatch = datosQR.match(/(\d+)/);
            if (numMatch && numMatch[1]) {
                return parseInt(numMatch[1], 10);
            }
            
            return -1;
        } catch (error) {
            console.error('[registroQR] Error al extraer estudiante del QR:', error);
            return -1;
        }
    }

    /**
     * Método privado - Extraer ID de clase desde el código QR
     * @param datosQR - String con los datos del QR
     * @returns number - ID de la clase
     */
    private extraerClaseDeQR(datosQR: string): number {
        try {
            // Formato esperado: "CLASE:456" o similar
            const match = datosQR.match(/CLASE:(\d+)/i);
            if (match && match[1]) {
                return parseInt(match[1], 10);
            }
            
            return this.tabla; // Valor por defecto
        } catch (error) {
            console.error('[registroQR] Error al extraer clase del QR:', error);
            return this.tabla;
        }
    }

    /**
     * Método privado - Extraer ID de materia desde el código QR TEMPLATE METHOD
     * @param datosQR - String con los datos del QR
     * @returns number - ID de la materia
     */
    private extraerMateriaDeQR(datosQR: string): number {
        try {
            // Formato esperado: "MATERIA:789" o similar
            const match = datosQR.match(/MATERIA:(\d+)/i);
            if (match && match[1]) {
                return parseInt(match[1], 10);
            }
            
            return Math.floor(this.tabla / 10) + 1; // Valor calculado
        } catch (error) {
            console.error('[registroQR] Error al extraer materia del QR:', error);
            return -1;
        }
    }

    /**
     * Limpiar los datos QR y la cola de estudiantes
     */
    public limpiarDatos(): void {
        this.datosQR = null;
        this.datosEstudiantes = [];
        console.log('[registroQR] Datos QR y cola de estudiantes limpiados');
    }

    /**
     * Obtener la cantidad de estudiantes en la cola
     */
    public getCantidadEstudiantesEnCola(): number {
        return this.datosEstudiantes.length;
    }

    /**
     * Verificar si hay datos QR disponibles
     */
    public tieneDatosQR(): boolean {
        return this.datosQR !== null && this.datosQR.length > 0;
    }
}