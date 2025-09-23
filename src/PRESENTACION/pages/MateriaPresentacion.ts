import { IMateria, IMateriaForm, IMateriaState } from '../types/materia.types';

export class MateriaPresentacion {
    private state: IMateriaState = {
        materias: [],
        mensaje: '',
        error: ''
    };

    async init(): Promise<void> {
        await this.cargarMaterias();
    }

    private async cargarMaterias(): Promise<void> {
        try {
            const response = await fetch('/api/materias');
            const materias = await response.json() as IMateria[];
            this.state.materias = materias;
            this.state.error = '';
        } catch (error) {
            this.state.error = error instanceof Error ? error.message : 'Error al cargar materias';
        }
    }

    async crearMateria(materiaData: IMateriaForm): Promise<void> {
        try {
            const response = await fetch('/api/materias', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(materiaData)
            });

            if (!response.ok) {
                throw new Error('Error al crear la materia');
            }

            const nuevaMateria = await response.json() as IMateria;
            this.state.materias = [...this.state.materias, nuevaMateria];
            this.state.mensaje = 'Materia creada exitosamente';
            this.state.error = '';
        } catch (error) {
            this.state.error = error instanceof Error ? error.message : 'Error al crear la materia';
            this.state.mensaje = '';
        }
    }

    async editarMateria(id: number, materiaData: IMateriaForm): Promise<void> {
        try {
            const response = await fetch(`/api/materias/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(materiaData)
            });

            if (!response.ok) {
                throw new Error('Error al actualizar la materia');
            }

            const materiaActualizada = await response.json() as IMateria;
            this.state.materias = this.state.materias.map(materia => 
                materia.id === id ? materiaActualizada : materia
            );
            this.state.mensaje = 'Materia actualizada exitosamente';
            this.state.error = '';
            this.state.materiaSeleccionada = undefined;
        } catch (error) {
            this.state.error = error instanceof Error ? error.message : 'Error al actualizar la materia';
            this.state.mensaje = '';
        }
    }

    async eliminarMateria(id: number): Promise<void> {
        try {
            const response = await fetch(`/api/materias/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Error al eliminar la materia');
            }

            this.state.materias = this.state.materias.filter(materia => materia.id !== id);
            this.state.mensaje = 'Materia eliminada exitosamente';
            this.state.error = '';
        } catch (error) {
            this.state.error = error instanceof Error ? error.message : 'Error al eliminar la materia';
            this.state.mensaje = '';
        }
    }

    getState(): IMateriaState {
        return { ...this.state };
    }
}
