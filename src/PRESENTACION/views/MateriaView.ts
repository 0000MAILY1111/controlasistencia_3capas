import { IMateria, IMateriaForm } from '../types/materia.types';

interface IMateriaViewProps {
    materias: IMateria[];
    onCrearMateria: (materia: IMateriaForm) => Promise<void>;
    onEditarMateria: (id: number, materia: IMateriaForm) => Promise<void>;
    onEliminarMateria: (id: number) => Promise<void>;
    error?: string;
    mensaje?: string;
    materiaSeleccionada?: IMateria;
}

export class MateriaView {
    private container: HTMLElement;
    private props: IMateriaViewProps;

    constructor(container: HTMLElement, props: IMateriaViewProps) {
        this.container = container;
        this.props = props;
        this.render();
    }

    private render(): void {
        this.container.innerHTML = `
            <div class="materia-container">
                <h1>Gestión de Materias</h1>
                
                ${this.renderFormulario()}
                ${this.renderListadoMaterias()}
                ${this.renderMensajes()}
            </div>
        `;
        this.configurarEventos();
    }

    private renderFormulario(): string {
        const materia = this.props.materiaSeleccionada;
        return `
            <div class="seccion-formulario">
                <h2>${materia ? 'Editar' : 'Nueva'} Materia</h2>
                <form id="materiaForm">
                    <div class="form-grupo">
                        <label for="nombre">Nombre:</label>
                        <input type="text" id="nombre" required 
                            value="${materia?.nombre || ''}" 
                            placeholder="Nombre de la materia">
                    </div>
                    <div class="form-grupo">
                        <label for="descripcion">Descripción:</label>
                        <textarea id="descripcion" rows="3" 
                            placeholder="Descripción de la materia">${materia?.descripcion || ''}</textarea>
                    </div>
                    <div class="form-grupo">
                        <label for="creditos">Créditos:</label>
                        <input type="number" id="creditos" required min="1" max="10" 
                            value="${materia?.creditos || '4'}">
                    </div>
                    <div class="form-grupo">
                        <label for="nivel">Nivel:</label>
                        <select id="nivel" required>
                            <option value="">Seleccione nivel...</option>
                            <option value="Básico" ${materia?.nivel === 'Básico' ? 'selected' : ''}>Básico</option>
                            <option value="Intermedio" ${materia?.nivel === 'Intermedio' ? 'selected' : ''}>Intermedio</option>
                            <option value="Avanzado" ${materia?.nivel === 'Avanzado' ? 'selected' : ''}>Avanzado</option>
                        </select>
                    </div>
                    <div class="form-acciones">
                        <button type="submit" class="btn-primary">
                            ${materia ? 'Actualizar' : 'Crear'} Materia
                        </button>
                        ${materia ? '<button type="button" class="btn-secondary" id="btnCancelar">Cancelar</button>' : ''}
                    </div>
                </form>
            </div>
        `;
    }

    private renderListadoMaterias(): string {
        if (this.props.materias.length === 0) {
            return '<p>No hay materias registradas</p>';
        }

        return `
            <div class="seccion-listado">
                <h2>Materias Registradas</h2>
                <table class="tabla-materias">
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Descripción</th>
                            <th>Créditos</th>
                            <th>Nivel</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.props.materias.map(materia => `
                            <tr>
                                <td>${this.escapeHtml(materia.nombre)}</td>
                                <td>${this.escapeHtml(materia.descripcion || '')}</td>
                                <td>${materia.creditos}</td>
                                <td>${this.escapeHtml(materia.nivel)}</td>
                                <td>
                                    <button class="btn-editar" data-id="${materia.id}">Editar</button>
                                    <button class="btn-eliminar" data-id="${materia.id}">Eliminar</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    private renderMensajes(): string {
        if (this.props.error) {
            return `<div class="mensaje error">${this.escapeHtml(this.props.error)}</div>`;
        }
        if (this.props.mensaje) {
            return `<div class="mensaje exito">${this.escapeHtml(this.props.mensaje)}</div>`;
        }
        return '';
    }

    private configurarEventos(): void {
        const form = document.getElementById('materiaForm') as HTMLFormElement;
        const btnCancelar = document.getElementById('btnCancelar');
        
        // Configurar eventos de edición y eliminación
        document.querySelectorAll('.btn-editar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = (e.target as HTMLElement).getAttribute('data-id');
                if (id) {
                    const materia = this.props.materias.find(m => m.id === parseInt(id));
                    if (materia) {
                        this.props.materiaSeleccionada = materia;
                        this.render();
                    }
                }
            });
        });

        document.querySelectorAll('.btn-eliminar').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = (e.target as HTMLElement).getAttribute('data-id');
                if (id && confirm('¿Está seguro de eliminar esta materia?')) {
                    await this.props.onEliminarMateria(parseInt(id));
                }
            });
        });

        // Configurar evento del formulario
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const materiaData: IMateriaForm = {
                    nombre: (document.getElementById('nombre') as HTMLInputElement).value,
                    descripcion: (document.getElementById('descripcion') as HTMLTextAreaElement).value,
                    creditos: parseInt((document.getElementById('creditos') as HTMLInputElement).value),
                    nivel: (document.getElementById('nivel') as HTMLSelectElement).value
                };

                if (this.props.materiaSeleccionada) {
                    await this.props.onEditarMateria(this.props.materiaSeleccionada.id, materiaData);
                } else {
                    await this.props.onCrearMateria(materiaData);
                }
            });
        }

        // Configurar botón cancelar
        if (btnCancelar) {
            btnCancelar.addEventListener('click', () => {
                this.props.materiaSeleccionada = undefined;
                this.render();
            });
        }
    }

    private escapeHtml(texto: string | null | undefined): string {
        if (!texto) return '';
        return texto
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    update(props: Partial<IMateriaViewProps>): void {
        this.props = { ...this.props, ...props };
        this.render();
    }
}