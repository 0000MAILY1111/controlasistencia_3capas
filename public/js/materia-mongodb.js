// Funciones para manejar materias con MongoDB
class MateriaMongoDB {
    constructor() {
        this.baseURL = '/api/materias';
        this.materiasRegistradas = [];
    }

    // Crear materia en MongoDB
    async crearMateria(nombre) {
        try {
            const response = await fetch(this.baseURL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nombre: nombre.trim() })
            });

            const result = await response.json();

            if (result.success) {
                // Recargar la lista de materias
                await this.cargarTodasLasMaterias();
                return { success: true, data: result.data };
            } else {
                return { success: false, message: result.message };
            }
        } catch (error) {
            console.error('Error al crear materia:', error);
            return { success: false, message: 'Error de conexión con el servidor' };
        }
    }

    // Cargar todas las materias desde MongoDB
    async cargarTodasLasMaterias() {
        try {
            const response = await fetch(this.baseURL);
            const result = await response.json();

            if (result.success) {
                this.materiasRegistradas = result.data;
                this.actualizarSelectMaterias();
                this.mostrarTodasLasMaterias();
                return result.data;
            } else {
                console.error('Error al cargar materias:', result.message);
                return [];
            }
        } catch (error) {
            console.error('Error al cargar materias:', error);
            return [];
        }
    }

    // Actualizar el select de materias en todos los formularios
    actualizarSelectMaterias() {
        const selects = document.querySelectorAll('select[id*="materia"]');
        
        selects.forEach(select => {
            // Guardar el valor seleccionado actual
            const valorActual = select.value;
            
            // Limpiar opciones existentes (excepto la primera)
            while (select.children.length > 1) {
                select.removeChild(select.lastChild);
            }
            
            // Agregar las nuevas materias
            this.materiasRegistradas.forEach(materia => {
                const option = document.createElement('option');
                option.value = materia.id;
                option.textContent = materia.nombre;
                select.appendChild(option);
            });
            
            // Restaurar el valor seleccionado si aún existe
            if (valorActual) {
                select.value = valorActual;
            }
        });
    }

    // Mostrar todas las materias en la interfaz
    mostrarTodasLasMaterias() {
        const materiasContainer = document.getElementById('materias-list');
        
        if (!materiasContainer) return;

        if (this.materiasRegistradas.length === 0) {
            materiasContainer.innerHTML = `
                <div style="text-align: center; padding: 40px; color: #666;">
                    <i class="fas fa-book" style="font-size: 3em; margin-bottom: 10px;"></i>
                    <h3>No hay materias registradas</h3>
                    <p>Las materias creadas aparecerán aquí</p>
                </div>
            `;
            return;
        }

        let html = `
            <div style="margin-bottom: 20px;">
                <h3><i class="fas fa-book"></i> Materias Registradas (${this.materiasRegistradas.length})</h3>
            </div>
            <div style="display: grid; gap: 15px;">
        `;

        this.materiasRegistradas.forEach((materia, index) => {
            html += `
                <div style="background: linear-gradient(135deg, #e3f2fd 0%, #f0f8ff 100%); 
                           border: 1px solid #bbdefb; 
                           border-radius: 10px; 
                           padding: 15px; 
                           box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <h4 style="color: var(--primary-color); margin: 0 0 5px 0;">
                                <i class="fas fa-book"></i> ${materia.nombre}
                            </h4>
                            <p style="margin: 0; font-size: 0.9em; color: #666;">
                                <strong>ID:</strong> ${materia.id} | 
                                <strong>Creada:</strong> ${new Date(materia.createdAt || new Date()).toLocaleDateString('es-ES')}
                            </p>
                        </div>
                        <div style="display: flex; gap: 10px;">
                            <button class="btn btn-sm btn-warning" onclick="materiaMongoDB.editarMateria('${materia.id}', '${materia.nombre}')" title="Editar">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-danger" onclick="materiaMongoDB.eliminarMateria('${materia.id}')" title="Eliminar">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });

        html += '</div>';
        
        materiasContainer.innerHTML = html;
    }

    // Eliminar materia
    async eliminarMateria(id) {
        if (!confirm('¿Estás seguro de que quieres eliminar esta materia?')) {
            return;
        }

        try {
            const response = await fetch(`${this.baseURL}/${id}`, {
                method: 'DELETE'
            });

            const result = await response.json();

            if (result.success) {
                // Recargar la lista de materias
                await this.cargarTodasLasMaterias();
                this.mostrarAlerta('Materia eliminada exitosamente', 'success');
                return true;
            } else {
                this.mostrarAlerta(result.message || 'Error al eliminar materia', 'danger');
                return false;
            }
        } catch (error) {
            console.error('Error al eliminar materia:', error);
            this.mostrarAlerta('Error de conexión con el servidor', 'danger');
            return false;
        }
    }

    // Editar materia
    async editarMateria(id, nombreActual) {
        const nuevoNombre = prompt('Ingresa el nuevo nombre de la materia:', nombreActual);
        
        if (!nuevoNombre || nuevoNombre.trim() === '' || nuevoNombre.trim() === nombreActual) {
            return;
        }

        try {
            const response = await fetch(`${this.baseURL}/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nombre: nuevoNombre.trim() })
            });

            const result = await response.json();

            if (result.success) {
                // Recargar la lista de materias
                await this.cargarTodasLasMaterias();
                this.mostrarAlerta('Materia actualizada exitosamente', 'success');
                return true;
            } else {
                this.mostrarAlerta(result.message || 'Error al actualizar materia', 'danger');
                return false;
            }
        } catch (error) {
            console.error('Error al actualizar materia:', error);
            this.mostrarAlerta('Error de conexión con el servidor', 'danger');
            return false;
        }
    }

    // Mostrar alerta
    mostrarAlerta(mensaje, tipo) {
        const alertContainer = document.getElementById('alert-container');
        if (!alertContainer) return;

        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${tipo}`;
        alertDiv.style.cssText = `
            padding: 12px 16px;
            margin: 10px 0;
            border-radius: 5px;
            font-weight: 500;
            ${tipo === 'success' ? 'background-color: #d4edda; color: #155724; border: 1px solid #c3e6cb;' : ''}
            ${tipo === 'danger' ? 'background-color: #f8d7da; color: #721c24; border: 1px solid #f5c6cb;' : ''}
        `;
        alertDiv.textContent = mensaje;

        alertContainer.innerHTML = '';
        alertContainer.appendChild(alertDiv);

        // Remover la alerta después de 4 segundos
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.parentNode.removeChild(alertDiv);
            }
        }, 4000);
    }

    // Validar datos de materia
    validarDatosMateria(nombre) {
        if (!nombre || nombre.trim().length < 2) {
            return { valid: false, message: 'El nombre de la materia debe tener al menos 2 caracteres' };
        }

        if (nombre.trim().length > 100) {
            return { valid: false, message: 'El nombre de la materia no puede exceder 100 caracteres' };
        }

        return { valid: true };
    }
}

// Instancia global
window.materiaMongoDB = new MateriaMongoDB();
