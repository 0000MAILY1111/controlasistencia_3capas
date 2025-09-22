export class Estudiante {
    public registro: number;
    public apellido_paterno: string;
    public apellido_materno: string;
    public nombre: string;

    constructor(
        registro: number,
        apellido_paterno: string,
        apellido_materno: string,
        nombre: string
    ) {
        this.registro = registro;
        this.apellido_paterno = apellido_paterno;
        this.apellido_materno = apellido_materno;
        this.nombre = nombre;
    }

}