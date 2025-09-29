import { IMateriaDato } from "../../DATOS/infrastructure/IMateriaDato";
import { Materia } from "../../DATOS/Materia";


export class MateriaPresentacion {
    constructor(private materiaDato: IMateriaDato) {}

    public async obtenerMaterias(): Promise<Materia[]> {
        return this.materiaDato.obtenerTodos();
    }

    public async obtenerMateriaPorId(id: string): Promise<Materia | null> {
        return this.materiaDato.obtenerPorId(id);
    }

    public async crearMateria(nombre: string): Promise<Materia> {
        return this.materiaDato.crear(nombre);
    }

    public async actualizarMateria(id: string, nombre: string): Promise<Materia | null> {
        return this.materiaDato.actualizar(id, nombre);
    }

    public async eliminarMateria(id: string): Promise<boolean> {
        return this.materiaDato.eliminar(id);
    }
}