import { Asistencia } from "DATOS/Asistencia";
import { IAsistenciaDato } from "DATOS/infrastructure/IAsistenciaDato";
import { IEstudianteRepositorio } from "DATOS/infrastructure/IEstudianteDato";


export class AsistenciaPresentacion {
 constructor(
        private asistenciaRepo: IAsistenciaDato,
        private estudianteRepo: IEstudianteRepositorio
    ) {}

    async ejecutar(codigoQR: string, claseId: number): Promise<boolean> {
        const estudianteId = parseInt(codigoQR);
        const estudiante = await this.estudianteRepo.obtenerPorId(estudianteId);
        
        if (!estudiante) return false;

        const nuevaAsistencia = new Asistencia(
            0, // ID se genera en BD
            claseId,
            estudianteId,
            codigoQR
        );

        await this.asistenciaRepo.guardar(nuevaAsistencia);
        return true;
    }


}

export class ObtenerAsistencias {
    constructor(private asistenciaRepo: IAsistenciaDato) {}

    async porClase(claseId: number): Promise<Asistencia[]> {
        return await this.asistenciaRepo.obtenerPorClase(claseId);
    }

    async porEstudiante(estudianteId: number): Promise<Asistencia[]> {
        return await this.asistenciaRepo.obtenerPorEstudiante(estudianteId);
    }
}