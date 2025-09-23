import { IAsistencia, IClase, IEstudiante } from '../types/asistencia.types';


interface IAsistenciaViewProps {
    asistencias: IAsistencia[];
    clases: IClase[];
    estudiantes: IEstudiante[];
    onRegistrarAsistencia: (estudianteId: number, claseId: number) => Promise<void>;
    onCargarAsistencias: (claseId: number) => Promise<void>;
    error?: string;
    mensaje?: string;
}

export class AsistenciaView {
    private container: HTMLElement;
    private props: IAsistenciaViewProps;
    private qrScanner: any;

    constructor(container: HTMLElement, props: IAsistenciaViewProps) {
        this.container = container;
        this.props = props;
        this.render();
    }

    private render(): void {
        this.container.innerHTML = `
            <div class="asistencia-container">
                <h1>Control de Asistencia</h1>
                
                ${this.renderSeleccionClase()}
                ${this.renderEscanerQR()}
                ${this.renderListadoAsistencia()}
                ${this.renderMensajes()}
            </div>
        `;
        this.configurarEventos();
    }

    private renderSeleccionClase(): string {
        return `
            <div class="seccion-clase">
                <h2>Seleccionar Clase</h2>
                <div class="form-grupo">
                    <select id="selectClase" class="select-clase">
                        <option value="">Seleccione una clase...</option>
                        ${this.props.clases.map(clase => `
                            <option value="${clase.id}">
                                ${this.escapeHtml(clase.nombre)} - ${this.escapeHtml(clase.materia.nombre)}
                            </option>
                        `).join('')}
                    </select>
                </div>
            </div>
        `;
    }

    private renderEscanerQR(): string {
        return `
            <div class="seccion-scanner">
                <h2>Escanear Código QR</h2>
                <div class="scanner-container">
                    <video id="qr-video" class="qr-video"></video>
                    <div class="scanner-overlay">
                        <div class="scanner-line"></div>
                    </div>
                </div>
                <div class="scanner-controls">
                    <button id="btnIniciarScanner" class="btn-primary">Iniciar Scanner</button>
                    <button id="btnDetenerScanner" class="btn-secondary" disabled>Detener Scanner</button>
                </div>
            </div>
        `;
    }

    private renderListadoAsistencia(): string {
        if (this.props.asistencias.length === 0) {
            return '<p class="no-data">No hay registros de asistencia para esta clase</p>';
        }

        return `
            <div class="seccion-listado">
                <h2>Registro de Asistencias</h2>
                <table class="tabla-asistencias">
                    <thead>
                        <tr>
                            <th>Estudiante</th>
                            <th>Hora de Registro</th>
                            <th>Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.props.asistencias.map(asistencia => {
                            const estudiante = this.props.estudiantes.find(e => e.id === asistencia.estudianteId);
                            return `
                                <tr>
                                    <td>${this.escapeHtml(estudiante ? estudiante.nombre : 'Desconocido')}</td>
                                    <td>${new Date(asistencia.fecha).toLocaleString()}</td>
                                    <td>
                                        <span class="badge ${asistencia.estado === 'Presente' ? 'presente' : 'ausente'}">
                                            ${this.escapeHtml(asistencia.estado)}
                                        </span>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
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
        const selectClase = document.getElementById('selectClase') as HTMLSelectElement;
        const btnIniciarScanner = document.getElementById('btnIniciarScanner') as HTMLButtonElement;
        const btnDetenerScanner = document.getElementById('btnDetenerScanner') as HTMLButtonElement;
        
        if (selectClase) {
            selectClase.addEventListener('change', async () => {
                const claseId = parseInt(selectClase.value);
                if (claseId) {
                    await this.props.onCargarAsistencias(claseId);
                }
            });
        }

        if (btnIniciarScanner) {
            btnIniciarScanner.addEventListener('click', () => {
                this.iniciarScanner();
                btnIniciarScanner.disabled = true;
                btnDetenerScanner.disabled = false;
            });
        }

        if (btnDetenerScanner) {
            btnDetenerScanner.addEventListener('click', () => {
                this.detenerScanner();
                btnIniciarScanner.disabled = false;
                btnDetenerScanner.disabled = true;
            });
        }
    }

    private async iniciarScanner(): Promise<void> {
        try {
            const selectClase = document.getElementById('selectClase') as HTMLSelectElement;
            const claseId = parseInt(selectClase.value);

            if (!claseId) {
                throw new Error('Debe seleccionar una clase antes de iniciar el scanner');
            }

            // Aquí se implementaría la lógica del scanner QR
            // Por ahora, es un placeholder para la implementación real
            console.log('Iniciando scanner QR...');
        } catch (error) {
            if (error instanceof Error) {
                this.props.error = error.message;
            } else {
                this.props.error = 'Error desconocido al iniciar el scanner';
            }
            this.renderMensajes();
        }
    }

    private detenerScanner(): void {
        if (this.qrScanner) {
            // Detener el scanner QR
            console.log('Deteniendo scanner QR...');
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

    update(props: Partial<IAsistenciaViewProps>): void {
        this.props = { ...this.props, ...props };
        this.render();
    }
}