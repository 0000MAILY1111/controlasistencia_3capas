import { ConexionMongoDB } from './DATOS/ConexionMongoDB';
import { EstudianteDatoMongoDB } from './DATOS/infrastructure/EstudianteDatoMongoDB';

async function probarEstudiantesCompleto() {
    console.log('🧪 Iniciando prueba completa de Estudiantes con todos los campos...\n');

    try {
        // Probar conexión
        await ConexionMongoDB.conectar();
        console.log('✅ Conexión a MongoDB exitosa\n');

        // Probar operaciones CRUD de estudiantes con todos los campos
        const estudianteDato = new EstudianteDatoMongoDB();

        // Crear estudiantes de prueba con todos los campos
        console.log('📝 Creando estudiantes de prueba con todos los campos...');
        
        const estudiante1 = await estudianteDato.crear(
            26987542, 
            'Torrico', 
            'Yuca', 
            'Ana Maria',
            'anamari@gmail.com',
            '7869335',
            '2'
        );
        console.log('✅ Estudiante 1 creado:', estudiante1);

        const estudiante2 = await estudianteDato.crear(
            12345678, 
            'García', 
            'López', 
            'Juan Carlos',
            'juan.garcia@email.com',
            '71234567',
            '1'
        );
        console.log('✅ Estudiante 2 creado:', estudiante2);

        const estudiante3 = await estudianteDato.crear(
            87654321, 
            'Martínez', 
            'Rodríguez', 
            'María Elena',
            'maria.martinez@email.com',
            '78901234',
            '3'
        );
        console.log('✅ Estudiante 3 creado:', estudiante3);

        // Obtener todos los estudiantes
        console.log('\n📋 Obteniendo todos los estudiantes...');
        const todosLosEstudiantes = await estudianteDato.obtenerTodos();
        console.log('✅ Estudiantes encontrados:', todosLosEstudiantes.length);
        todosLosEstudiantes.forEach(estudiante => {
            console.log(`   - ${estudiante.nombre} ${estudiante.apellido_paterno} ${estudiante.apellido_materno}`);
            console.log(`     Registro: ${estudiante.registro}, Email: ${estudiante.email}, Teléfono: ${estudiante.telefono}, Grupo: ${estudiante.grupo}`);
        });

        // Obtener estudiante por registro
        console.log('\n🔍 Obteniendo estudiante por registro...');
        const estudiantePorRegistro = await estudianteDato.obtenerPorRegistro(26987542);
        console.log('✅ Estudiante encontrado:', estudiantePorRegistro);

        // Actualizar estudiante con todos los campos
        console.log('\n✏️ Actualizando estudiante con todos los campos...');
        const estudianteActualizado = await estudianteDato.actualizar(
            26987542, 
            'Torrico', 
            'Yuca', 
            'Ana María (Actualizada)',
            'ana.maria.actualizada@gmail.com',
            '7869335',
            '1'
        );
        console.log('✅ Estudiante actualizado:', estudianteActualizado);

        // Limpiar datos de prueba
        console.log('\n🗑️ Limpiando datos de prueba...');
        await estudianteDato.eliminar(26987542);
        await estudianteDato.eliminar(12345678);
        await estudianteDato.eliminar(87654321);
        console.log('✅ Datos de prueba eliminados');

        console.log('\n🎉 ¡Todas las pruebas completas de estudiantes pasaron exitosamente!');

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
probarEstudiantesCompleto();
