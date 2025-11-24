export class Grupo {
    public id: number;
    public nombre: string;
    public descripcion: string;
    public sigla: string;

    constructor(
        id: number,
        nombre: string,
        descripcion: string = '',
        sigla: string = ''
    ) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.sigla = sigla;
    }

    //METODO PARA OBTENER LA ASISTENCIA LA SIGLA 
    public asistenciaSigla(): string {
        return `Grupo: ${this.nombre} | Sigla: ${this.sigla}`;
    }

}