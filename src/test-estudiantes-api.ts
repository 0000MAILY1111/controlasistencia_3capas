import { ConexionMongoDB } from './DATOS/ConexionMongoDB';
import { EstudianteDatoMongoDB } from './DATOS/infrastructure/EstudianteDatoMongoDB';

async function probarAPIEstudiantes() {
    console.log('🧪 Iniciando prueba de API de Estudiantes...\n');

    try {
        // Probar conexión
        await ConexionMongoDB.conectar();
        console.log('✅ Conexión a MongoDB exitosa\n');

        // Probar operaciones CRUD de estudiantes
        const estudianteDato = new EstudianteDatoMongoDB();

        // Crear estudiantes de prueba
        console.log('📝 Creando estudiantes de prueba...');
        
        const estudiante1 = await estudianteDato.crear(12345, 'García', 'López', 'Juan');
        console.log('✅ Estudiante 1 creado:', estudiante1);

        const estudiante2 = await estudianteDato.crear(67890, 'Martínez', 'Rodríguez', 'María');
        console.log('✅ Estudiante 2 creado:', estudiante2);

        const estudiante3 = await estudianteDato.crear(11111, 'Torrico', 'Yuca', 'Ana Maria');
        console.log('✅ Estudiante 3 creado:', estudiante3);

        // Obtener todos los estudiantes
        console.log('\n📋 Obteniendo todos los estudiantes...');
        const todosLosEstudiantes = await estudianteDato.obtenerTodos();
        console.log('✅ Estudiantes encontrados:', todosLosEstudiantes.length);
        todosLosEstudiantes.forEach(estudiante => {
            console.log(`   - ${estudiante.nombre} ${estudiante.apellido_paterno} ${estudiante.apellido_materno} (Registro: ${estudiante.registro})`);
        });

        // Obtener estudiante por registro
        console.log('\n🔍 Obteniendo estudiante por registro...');
        const estudiantePorRegistro = await estudianteDato.obtenerPorRegistro(12345);
        console.log('✅ Estudiante encontrado:', estudiantePorRegistro);

        // Actualizar estudiante
        console.log('\n✏️ Actualizando estudiante...');
        const estudianteActualizado = await estudianteDato.actualizar(12345, 'García', 'López', 'Juan Carlos');
        console.log('✅ Estudiante actualizado:', estudianteActualizado);

        // Limpiar datos de prueba
        console.log('\n🗑️ Limpiando datos de prueba...');
        await estudianteDato.eliminar(12345);
        await estudianteDato.eliminar(67890);
        await estudianteDato.eliminar(11111);
        console.log('✅ Datos de prueba eliminados');

        console.log('\n🎉 ¡Todas las pruebas de API de estudiantes pasaron exitosamente!');

    } catch (error) {
        console.error('❌ Error durante las pruebas:', error);
    } finally {
        // Cerrar conexión
        await ConexionMongoDB.desconectar();
        console.log('\n🔌 Conexión cerrada');
        process.exit(0);
    }
}

// Ejecutar pruebas
probarAPIEstudiantes();
