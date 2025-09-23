import { Asistencia } from "DATOS/Asistencia";

export interface IAsistenciaDato {
    guardar(asistencia: Asistencia): Promise<void>;
    obtenerPorClase(claseId: number): Promise<Asistencia[]>;
    obtenerPorEstudiante(estudianteId: number): Promise<Asistencia[]>;
}