export class ServicioMateria {
    private repositorioMateria: IRepositorioMateria;

    constructor(repositorioMateria: IRepositorioMateria) {
        this.repositorioMateria = repositorioMateria;
    }

    async crearMateria(
        nombreMateria: string,
        numeroCreditos: number
    ): Promise<ResultadoOperacion<Materia>> {
        try {
            // Validaciones de negocio
            if (!nombreMateria || nombreMateria.trim().length === 0) {
                return ResultadoOperacion.error('El nombre de la materia es obligatorio');
            }

            if (numeroCreditos <= 0 || numeroCreditos > 10) {
                return ResultadoOperacion.error('El número de créditos debe estar entre 1 y 10');
            }

            // Verificar duplicados
            const materiasExistentes = await this.repositorioMateria.buscarPorNombre(nombreMateria);
            if (materiasExistentes.length > 0) {
                return ResultadoOperacion.error('Ya existe una materia con este nombre');
            }

            const nuevaMateria = await this.repositorioMateria.crear({
                nombreMateria: nombreMateria.trim(),
                numeroCreditos,
                estado: EstadoMateria.ACTIVO
            });

            return ResultadoOperacion.exitoso(nuevaMateria, 'Materia creada correctamente');

        } catch (error) {
            return ResultadoOperacion.error(`Error al crear materia: ${error.message}`);
        }
    }

    async obtenerMateriasActivas(): Promise<ResultadoOperacion<Materia[]>> {
        try {
            const materias = await this.repositorioMateria.obtenerPorEstado(EstadoMateria.ACTIVO);
            return ResultadoOperacion.exitoso(materias);
        } catch (error) {
            return ResultadoOperacion.error(`Error al obtener materias: ${error.message}`);
        }
    }

    async actualizarMateria(
        id: number,
        datosActualizacion: Partial<Materia>
    ): Promise<ResultadoOperacion<Materia>> {
        try {
            const materiaExistente = await this.repositorioMateria.obtenerPorId(id);
            if (!materiaExistente) {
                return ResultadoOperacion.error('Materia no encontrada');
            }

            const materiaActualizada = await this.repositorioMateria.actualizar(id, datosActualizacion);
            return ResultadoOperacion.exitoso(materiaActualizada!, 'Materia actualizada correctamente');

        } catch (error) {
            return ResultadoOperacion.error(`Error al actualizar materia: ${error.message}`);
        }
    }
}
