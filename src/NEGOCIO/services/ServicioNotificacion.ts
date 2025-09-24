export class ServicioNotificacion {
    constructor() {}

    public async notificarRegistroAsistencia(asistencia: any): Promise<void> {
        try {
            // Aquí iría la lógica de notificación (email, SMS, etc.)
            console.log('Notificación enviada para asistencia:', asistencia);
        } catch (error) {
            throw new Error('Error al enviar notificación');
        }
    }
}