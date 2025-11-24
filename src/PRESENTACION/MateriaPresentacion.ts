import { IMateriaDato } from "../../DATOS/infrastructure/IMateriaDato";
import { Materia } from "../../DATOS/Materia";


export class MateriaPresentacion {
    constructor(private materiaDato: IMateriaDato) {}

    public async obtenerMaterias(): Promise<Materia[]> {
        return this.materiaDato.obtenerTodos();
    }

    public async obtenerMateriaPorId(id: number): Promise<Materia | null> {
        return this.materiaDato.obtenerPorId(id);
    }
}