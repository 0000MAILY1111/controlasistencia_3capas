import { AsistenciaPresentacion, ObtenerAsistencias } from "PRESENTACION/pages/AsistenciaPresentacion";

export class AsistenciaControllerNegocio {
        constructor(
        private registrarAsistencia: AsistenciaPresentacion,
        private obtenerAsistencias: ObtenerAsistencias
    ) {}

    async registrar(codigoQR: string, claseId: number): Promise<{exito: boolean}> {
        const resultado = await this.registrarAsistencia.ejecutar(codigoQR, claseId);
        return { exito: resultado };
    }

    async listarPorClase(claseId: number) {
        const asistencias = await this.obtenerAsistencias.porClase(claseId);
        return { datos: asistencias };
    }


}