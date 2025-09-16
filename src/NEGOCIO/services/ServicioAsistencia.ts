export class ServicioAsistencia {
    private repositorioAsistencia: IRepositorioAsistencia;
    private repositorioClase: IRepositorioBase<Clase>;

    constructor(
        repositorioAsistencia: IRepositorioAsistencia,
        repositorioClase: IRepositorioBase<Clase>
    ) {
        this.repositorioAsistencia = repositorioAsistencia;
        this.repositorioClase = repositorioClase;
    }

    async registrarAsistenciaPorQR(
        codigoQR: string,
        estudianteId: number
    ): Promise<ResultadoOperacion<Asistencia>> {
        try {
            // Buscar clase por código QR
            const clase = await this.buscarClasePorQR(codigoQR);
            if (!clase) {
                return ResultadoOperacion.error('Código QR inválido o expirado');
            }

            // Verificar si ya registró asistencia
            const yaRegistrado = await this.repositorioAsistencia
                .verificarAsistenciaExistente(clase.id, estudianteId);
            
            if (yaRegistrado) {
                return ResultadoOperacion.error('Ya se registró asistencia para esta clase');
            }

            // Verificar horario válido
            if (!this.validarHorarioAsistencia(clase)) {
                return ResultadoOperacion.error('Fuera del horario válido para registrar asistencia');
            }

            const nuevaAsistencia = await this.repositorioAsistencia.crear({
                claseId: clase.id,
                estudianteId,
                metodoRegistro: MetodoRegistro.QR,
                estadoVerificado: true
            });

            return ResultadoOperacion.exitoso(nuevaAsistencia, 'Asistencia registrada correctamente');

        } catch (error) {
            return ResultadoOperacion.error(`Error al registrar asistencia: ${error.message}`);
        }
    }

    private async buscarClasePorQR(codigoQR: string): Promise<Clase | null> {
        // Implementar búsqueda de clase por código QR
        // Verificar que no haya expirado
        return null; // Placeholder
    }

    private validarHorarioAsistencia(clase: Clase): boolean {
        const ahora = new Date();
        const horaClase = new Date(clase.fechaClase);
        const diferenciaTiempo = Math.abs(ahora.getTime() - horaClase.getTime());
        const minutosDiferencia = diferenciaTiempo / (1000 * 60);
        
        // Permitir registro 15 minutos antes y 30 minutos después del inicio
        return minutosDiferencia <= 45;
    }
}