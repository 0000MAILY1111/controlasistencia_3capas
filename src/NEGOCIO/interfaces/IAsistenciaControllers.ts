import { IClaseAsistencia } from "../../DATOS/infrastructure/IAsistenciaDato";

export interface IRegistroAsistenciaControllers {
    ejecutar(codigoQR: string, claseId: number): Promise<boolean>;
}

export interface IObtenerAsistenciasControllers {
    porClase(claseId: number): Promise<IClaseAsistencia[]>;
    todas(): Promise<IClaseAsistencia[]>;
}