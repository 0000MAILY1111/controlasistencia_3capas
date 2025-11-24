export class Materia {
    public id: number;
    public nombre: string;

    constructor(
        id: number,
        nombre: string
    ) {
        this.id = id;
        this.nombre = nombre;
    }

    ///Metodo para obtener la AsistenciaDocente 
    public asistenciaDocente(): string {
        return `Materia: ${this.nombre} (ID: ${this.id})`;
    }
}