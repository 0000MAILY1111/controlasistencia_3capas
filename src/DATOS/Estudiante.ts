export class Estudiante {
    public registro: number;
    public apellido_paterno: string;
    public apellido_materno: string;
    public nombre: string;

    constructor(
        registro: number,
        apellido_paterno: string,
        apellido_materno: string,
        nombre: string
    ) {
        this.registro = registro;
        this.apellido_paterno = apellido_paterno;
        this.apellido_materno = apellido_materno;
        this.nombre = nombre;
    }

    ///metodo para obtener el nombre completo del estudiante
  
    public AsistenciaEstado(): number {
        try {
            console.log(`[Estudiante] Obteniendo estado de asistencia para: ${this.nombre} ${this.apellido_paterno}`);

            const estado = this.determinarEstadoActual();
            
            console.log(`[Estudiante] Estado: ${estado}`);
            return estado;

        } catch (error) {
            console.error('[Estudiante] Error al obtener estado:', error);
            return -1; // Error
        }
    }

    /**
     * Método privado para determinar el estado actual
     */
    private determinarEstadoActual(): number {
    
        
        const mod = this.registro % 5;
        
        if (mod === 0) return 1; // Presente
        if (mod === 1) return 2; // Ausente
        if (mod === 2) return 3; // Tardanza
        if (mod === 3) return 4; // Justificado
        return 1; // Por defecto: Presente
    }

    /**
     * Obtener nombre completo
     */
    public getNombreCompleto(): string {
        return `${this.nombre} ${this.apellido_paterno} ${this.apellido_materno}`;
    }
}

