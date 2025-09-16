export class ControladorMateria {
    private servicioMateria: ServicioMateria;

    constructor(servicioMateria: ServicioMateria) {
        this.servicioMateria = servicioMateria;
    }

    async crearMateria(request: SolicitudCrearMateria): Promise<RespuestaAPI<Materia>> {
        const validacion = this.validarSolicitudCrear(request);
        if (!validacion.esValido) {
            return RespuestaAPI.badRequest(validacion.errores);
        }

        const resultado = await this.servicioMateria.crearMateria(
            request.nombreMateria,
            request.numeroCreditos
        );

        if (resultado.fueExitoso) {
            return RespuestaAPI.created(resultado.datos!, resultado.mensaje);
        } else {
            return RespuestaAPI.badRequest([resultado.error!]);
        }
    }

    async obtenerMaterias(): Promise<RespuestaAPI<Materia[]>> {
        const resultado = await this.servicioMateria.obtenerMateriasActivas();

        if (resultado.fueExitoso) {
            return RespuestaAPI.ok(resultado.datos!);
        } else {
            return RespuestaAPI.internalError(resultado.error!);
        }
    }

    private validarSolicitudCrear(request: SolicitudCrearMateria): ResultadoValidacion {
        const errores: string[] = [];

        if (!request.nombreMateria) {
            errores.push('Nombre de materia es requerido');
        }

        if (!request.numeroCreditos || request.numeroCreditos <= 0) {
            errores.push('Número de créditos debe ser mayor a 0');
        }

        return {
            esValido: errores.length === 0,
            errores
        };
    }
}