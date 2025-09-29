// Funciones para manejar estudiantes con MongoDB
class EstudianteMongoDB {
    constructor() {
        this.baseURL = '/api/estudiantes';
        this.estudiantesRegistrados = [];
    }

    // Registrar estudiante en MongoDB
    async registrarEstudiante(formData) {
        const studentData = {
            registro: parseInt(formData.get('registro')),
            nombre: formData.get('nombre'),
            apellido_paterno: formData.get('apellidoPaterno'),
            apellido_materno: formData.get('apellidoMaterno')
        };

        try {
            const response = await fetch(this.baseURL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(studentData)
            });

            const result = await response.json();

            if (result.success) {
                // Agregar información adicional del formulario
                const estudianteCompleto = {
                    ...result.data,
                    email: formData.get('email'),
                    telefono: formData.get('telefono'),
                    grupo: formData.get('grupo'),
                    fechaRegistro: new Date().toISOString()
                };

                // Cargar todos los estudiantes actualizados
                await this.cargarTodosLosEstudiantes();

                return { success: true, data: estudianteCompleto };
            } else {
                return { success: false, message: result.message };
            }
        } catch (error) {
            console.error('Error al registrar estudiante:', error);
            return { success: false, message: 'Error de conexión con el servidor' };
        }
    }

    // Cargar todos los estudiantes desde MongoDB
    async cargarTodosLosEstudiantes() {
        try {
            const response = await fetch(this.baseURL);
            const result = await response.json();

            if (result.success) {
                this.estudiantesRegistrados = result.data;
                this.mostrarTodosLosEstudiantes();
                return result.data;
            } else {
                console.error('Error al cargar estudiantes:', result.message);
                return [];
            }
        } catch (error) {
            console.error('Error al cargar estudiantes:', error);
            return [];
        }
    }

    // Mostrar todos los estudiantes en la interfaz
    mostrarTodosLosEstudiantes() {
        const studentInfoDiv = document.getElementById('studentInfo');
        
        if (this.estudiantesRegistrados.length === 0) {
            studentInfoDiv.innerHTML = `
                <div style="text-align: center; padding: 20px; color: #666;">
                    <i class="fas fa-users" style="font-size: 3em; margin-bottom: 10px;"></i>
                    <h3>No hay estudiantes registrados</h3>
                    <p>Los estudiantes registrados aparecerán aquí</p>
                </div>
            `;
            studentInfoDiv.style.display = 'block';
            return;
        }

        const grupoNames = {
            '1': 'Grupo A - Mañana',
            '2': 'Grupo B - Tarde',
            '3': 'Grupo C - Nocturno'
        };

        let html = `
            <div style="margin-bottom: 20px;">
                <h3><i class="fas fa-users"></i> Estudiantes Registrados (${this.estudiantesRegistrados.length})</h3>
            </div>
            <div style="display: grid; gap: 15px; max-height: 400px; overflow-y: auto;">
        `;

        this.estudiantesRegistrados.forEach((estudiante, index) => {
            html += `
                <div style="background: linear-gradient(135deg, #e8f5e8 0%, #f0f8f0 100%); 
                           border: 1px solid #c3e6c3; 
                           border-radius: 10px; 
                           padding: 15px; 
                           box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                        <h4 style="color: var(--success-color); margin: 0;">
                            <i class="fas fa-user-check"></i> ${estudiante.nombre} ${estudiante.apellido_paterno}
                        </h4>
                        <span style="background: var(--primary-color); color: white; padding: 4px 12px; border-radius: 15px; font-size: 0.85em; font-weight: bold;">
                            #${estudiante.registro}
                        </span>
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; font-size: 0.9em;">
                        <p><strong><i class="fas fa-user"></i> Nombre Completo:</strong><br> ${estudiante.nombre} ${estudiante.apellido_paterno} ${estudiante.apellido_materno}</p>
                        <p><strong><i class="fas fa-envelope"></i> Email:</strong><br> ${estudiante.email || 'No especificado'}</p>
                        <p><strong><i class="fas fa-phone"></i> Teléfono:</strong><br> ${estudiante.telefono || 'No especificado'}</p>
                        <p><strong><i class="fas fa-users"></i> Grupo:</strong><br> ${grupoNames[estudiante.grupo] || 'No especificado'}</p>
                        <p><strong><i class="fas fa-calendar"></i> Fecha de Registro:</strong><br> ${new Date(estudiante.createdAt || estudiante.fechaRegistro || new Date()).toLocaleDateString('es-ES', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                        })}</p>
                        <p><strong><i class="fas fa-database"></i> ID MongoDB:</strong><br> <span style="font-family: monospace; font-size: 0.8em; color: #666;">${estudiante._id || 'N/A'}</span></p>
                    </div>
                </div>
            `;
        });

        html += '</div>';
        
        studentInfoDiv.innerHTML = html;
        studentInfoDiv.style.display = 'block';
    }

    // Buscar estudiante por registro
    async buscarEstudiantePorRegistro(registro) {
        try {
            const response = await fetch(`${this.baseURL}/${registro}`);
            const result = await response.json();

            if (result.success) {
                return result.data;
            } else {
                return null;
            }
        } catch (error) {
            console.error('Error al buscar estudiante:', error);
            return null;
        }
    }

    // Validar datos básicos del estudiante
    validarDatosEstudiante(formData) {
        const registro = parseInt(formData.get('registro'));
        const nombre = formData.get('nombre');
        const apellidoPaterno = formData.get('apellidoPaterno');
        const apellidoMaterno = formData.get('apellidoMaterno');

        if (!registro || isNaN(registro) || registro <= 0) {
            return { valid: false, message: 'El registro debe ser un número positivo' };
        }

        if (!nombre || nombre.trim().length < 2) {
            return { valid: false, message: 'El nombre debe tener al menos 2 caracteres' };
        }

        if (!apellidoPaterno || apellidoPaterno.trim().length < 2) {
            return { valid: false, message: 'El apellido paterno debe tener al menos 2 caracteres' };
        }

        if (!apellidoMaterno || apellidoMaterno.trim().length < 2) {
            return { valid: false, message: 'El apellido materno debe tener al menos 2 caracteres' };
        }

        return { valid: true };
    }
}

// Instancia global
window.estudianteMongoDB = new EstudianteMongoDB();
