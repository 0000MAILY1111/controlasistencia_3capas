import { IAsistencia } from "../../PRESENTACION/types/asistencia.types";

export interface IRegistroAsistenciaService {
    ejecutar(codigoQR: string, claseId: number): Promise<boolean>;
}

export interface IObtenerAsistenciasService {
    porClase(claseId: number): Promise<IAsistencia[]>;
    todas(): Promise<IAsistencia[]>;
}