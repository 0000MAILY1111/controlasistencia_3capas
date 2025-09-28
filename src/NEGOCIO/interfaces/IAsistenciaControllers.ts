import { IClaseDato } from "../../DATOS/infrastructure/IClaseDato";
import { IAsistencia } from "../../PRESENTACION/types/asistencia.types";

export interface IRegistroAsistenciaControllers {
    ejecutar(codigoQR: string, claseId: number): Promise<boolean>;
}

export interface IObtenerAsistenciasControllers {
    porClase(claseId: number): Promise<IClaseDato[]>;
    todas(): Promise<IAsistencia[]>;
}