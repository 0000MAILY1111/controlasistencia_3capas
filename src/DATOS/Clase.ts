export class Clase  {
    public id: number;
    public fecha: Date;
    public horaInicio: string
    public horaFin: string
    public estado: boolean;

    constructor(
        id: number,
        fechaClase: Date,
        horaInicio: string,
        horaFin: string,
        estado: boolean = true
        
    ) {
        this.id = id;
        this.fecha = fechaClase;
        this.horaInicio = horaInicio;
        this.horaFin = horaFin;
        this.estado = true; 
    }

    public finalizarClase(): void {
        this.estado = false;
    }


    // Método privado para obtener el horario completo de la clase
    private obtenerHorarioCompleto(): string {
        return `${this.horaInicio} - ${this.horaFin}`;
    }

    // Método privado para obtener información de asistencia
    private obtenerInfoAsistencia(): string {
        const estadoTexto = this.estado ? 'Presente' : 'Ausente';
        const fechaFormateada = this.fecha.toLocaleDateString('es-ES');
        return `Fecha: ${fechaFormateada} | Horario: ${this.obtenerHorarioCompleto()} | Estado: ${estadoTexto}`;
    }


    ///METODO PPUBLICO PARA OBTENER EL HORARIO DE ASISTENCIA -
    private asistenciaHorario(): string {
        return this.obtenerHorarioCompleto();
    }

    public asistenciaHorarioEstado(): string {
        return `${this.asistenciaHorario()} | Estado: ${this.estado ? 'Presente' : 'Ausente'}`;
    }

   
}
