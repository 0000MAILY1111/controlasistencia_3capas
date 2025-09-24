interface IResultadoValidacion {
    esValido: boolean;
    mensaje?: string;
}

export class ValidadorClase {
    
    public validarCreacionClase(
        nombre: string, 
        materiaId: number, 
        fecha: string, 
        horaInicio: string, 
        horaFin: string
    ): IResultadoValidacion {
        
        // Validar nombre
        if (!nombre || nombre.trim().length === 0) {
            return { esValido: false, mensaje: 'El nombre de la clase es requerido' };
        }

        if (nombre.trim().length < 3) {
            return { esValido: false, mensaje: 'El nombre de la clase debe tener al menos 3 caracteres' };
        }

        // Validar materia ID
        if (!materiaId || typeof materiaId !== 'number' || materiaId <= 0) {
            return { esValido: false, mensaje: 'ID de materia inválido' };
        }

        // Validar fecha
        if (!fecha) {
            return { esValido: false, mensaje: 'La fecha es requerida' };
        }

        const fechaObj = new Date(fecha);
        if (isNaN(fechaObj.getTime())) {
            return { esValido: false, mensaje: 'Formato de fecha inválido' };
        }

        // Validar que la fecha no sea en el pasado (opcional)
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        fechaObj.setHours(0, 0, 0, 0);
        
        if (fechaObj < hoy) {
            return { esValido: false, mensaje: 'La fecha no puede ser en el pasado' };
        }

        // Validar horas
        if (!horaInicio || !this.validarFormatoHora(horaInicio)) {
            return { esValido: false, mensaje: 'Formato de hora de inicio inválido (HH:MM)' };
        }

        if (!horaFin || !this.validarFormatoHora(horaFin)) {
            return { esValido: false, mensaje: 'Formato de hora de fin inválido (HH:MM)' };
        }

        // Validar que la hora de fin sea posterior a la de inicio
        if (!this.validarRangoHoras(horaInicio, horaFin)) {
            return { esValido: false, mensaje: 'La hora de fin debe ser posterior a la hora de inicio' };
        }

        return { esValido: true };
    }

    public validarActualizacionClase(
        nombre?: string, 
        materiaId?: number, 
        fecha?: string, 
        horaInicio?: string, 
        horaFin?: string
    ): IResultadoValidacion {
        
        // Si se proporciona nombre, validarlo
        if (nombre !== undefined) {
            if (!nombre || nombre.trim().length === 0) {
                return { esValido: false, mensaje: 'El nombre de la clase no puede estar vacío' };
            }

            if (nombre.trim().length < 3) {
                return { esValido: false, mensaje: 'El nombre de la clase debe tener al menos 3 caracteres' };
            }
        }

        // Si se proporciona materia ID, validarlo
        if (materiaId !== undefined) {
            if (typeof materiaId !== 'number' || materiaId <= 0) {
                return { esValido: false, mensaje: 'ID de materia inválido' };
            }
        }

        // Si se proporciona fecha, validarla
        if (fecha !== undefined) {
            const fechaObj = new Date(fecha);
            if (isNaN(fechaObj.getTime())) {
                return { esValido: false, mensaje: 'Formato de fecha inválido' };
            }
        }

        // Si se proporcionan horas, validarlas
        if (horaInicio !== undefined && !this.validarFormatoHora(horaInicio)) {
            return { esValido: false, mensaje: 'Formato de hora de inicio inválido (HH:MM)' };
        }

        if (horaFin !== undefined && !this.validarFormatoHora(horaFin)) {
            return { esValido: false, mensaje: 'Formato de hora de fin inválido (HH:MM)' };
        }

        // Si se proporcionan ambas horas, validar el rango
        if (horaInicio !== undefined && horaFin !== undefined) {
            if (!this.validarRangoHoras(horaInicio, horaFin)) {
                return { esValido: false, mensaje: 'La hora de fin debe ser posterior a la hora de inicio' };
            }
        }

        return { esValido: true };
    }

    private validarFormatoHora(hora: string): boolean {
        const patronHora = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
        return patronHora.test(hora);
    }

    private validarRangoHoras(horaInicio: string, horaFin: string): boolean {
        const [horaIni, minutoIni] = horaInicio.split(':').map(Number);
        const [horaFinal, minutoFinal] = horaFin.split(':').map(Number);

        const minutosInicio = horaIni * 60 + minutoIni;
        const minutosFin = horaFinal * 60 + minutoFinal;

        return minutosFin > minutosInicio;
    }
}