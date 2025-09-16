// ==========================================
// 📄 src/config/types/EventManager.ts
// Event Manager - Singleton Pattern para gestión de eventos
// ==========================================

import { Logger } from './Logger';

// ========== INTERFACES Y TIPOS ==========
export interface EventData {
    timestamp: Date;
    source?: string;
    data?: any;
    [key: string]: any;
}

export interface StoredEvent {
    id: string;
    eventType: string;
    timestamp: Date;
    source?: string;
    data: any;
}

export interface EventHistoryOptions {
    eventType?: string;
    source?: string;
    limit?: number;
    startDate?: Date;
    endDate?: Date;
}

export interface EventSubscription {
    id: string;
    eventType: string;
    callback: EventCallback;
    once?: boolean;
    source?: string;
}

export type EventCallback = (data: any, event: StoredEvent) => void | Promise<void>;
export type EventUnsubscribe = () => void;

// Eventos específicos para el sistema de ministerios
export interface MinisterioEvents {
    // Estados
    'ministerio_estado_changed': {
        estadoAnterior: string;
        nuevoEstado: string;
        timestamp: Date;
        configuracion: any;
        ministerioId?: string;
    };
    'estado_validation_failed': {
        estadoAnterior: string;
        nuevoEstado: string;
        razon: string;
        timestamp: Date;
    };
    'estado_transition_requested': {
        estadoActual: string;
        estadoDestino: string;
        timestamp: Date;
    };

    // Acciones de usuario
    'accion_ejecutada': {
        accion: string;
        estado: string;
        exito: boolean;
        timestamp: Date;
        usuario?: string;
    };
    'accion_fallida': {
        accion: string;
        estado: string;
        error: string;
        timestamp: Date;
    };

    // Sistema
    'sistema_error': {
        mensaje: string;
        codigo?: string;
        modulo: string;
        timestamp: Date;
        error?: any;
    };
    'sistema_warning': {
        mensaje: string;
        modulo: string;
        timestamp: Date;
        data?: any;
    };

    // Datos
    'datos_actualizados': {
        entidad: string;
        id: string;
        cambios: any;
        timestamp: Date;
    };
    'configuracion_changed': {
        modulo: string;
        configuracion: any;
        timestamp: Date;
    };
}

// ========== EVENT MANAGER SINGLETON ==========
export class EventManager {
    private static instance: EventManager;
    private events: Map<string, EventSubscription[]> = new Map();
    private eventHistory: StoredEvent[] = [];
    private nextSubscriptionId = 0;
    private nextEventId = 0;
    private logger = Logger.getInstance();
    private maxHistorySize = 1000;

    private constructor() {
        this.logger.setContext('EVENT_MANAGER');
        this.logger.info('EventManager inicializado');
    }

    // ========== SINGLETON PATTERN ==========
    public static getInstance(): EventManager {
        if (!EventManager.instance) {
            EventManager.instance = new EventManager();
        }
        return EventManager.instance;
    }

    // ========== SUSCRIPCIÓN A EVENTOS ==========

    /**
     * Suscribirse a un evento
     */
    public subscribe<K extends keyof MinisterioEvents>(
        eventType: K,
        callback: (data: MinisterioEvents[K], event: StoredEvent) => void | Promise<void>,
        options: { once?: boolean; source?: string } = {}
    ): EventUnsubscribe {
        const subscription: EventSubscription = {
            id: `sub_${this.nextSubscriptionId++}`,
            eventType: eventType as string,
            callback: callback as EventCallback,
            once: options.once || false,
            source: options.source
        };

        if (!this.events.has(eventType as string)) {
            this.events.set(eventType as string, []);
        }

        this.events.get(eventType as string)!.push(subscription);

        this.logger.debug('Nueva suscripción registrada', {
            eventType,
            subscriptionId: subscription.id,
            once: subscription.once
        });

        // Retornar función para cancelar suscripción
        return () => this.unsubscribe(eventType as string, subscription.id);
    }

    /**
     * Suscribirse a un evento que se ejecuta solo una vez
     */
    public once<K extends keyof MinisterioEvents>(
        eventType: K,
        callback: (data: MinisterioEvents[K], event: StoredEvent) => void | Promise<void>,
        source?: string
    ): EventUnsubscribe {
        return this.subscribe(eventType, callback, { once: true, source });
    }

    /**
     * Cancelar suscripción
     */
    public unsubscribe(eventType: string, subscriptionId?: string): void {
        const subscriptions = this.events.get(eventType);
        if (!subscriptions) return;

        if (subscriptionId) {
            // Remover suscripción específica
            const index = subscriptions.findIndex(sub => sub.id === subscriptionId);
            if (index !== -1) {
                subscriptions.splice(index, 1);
                this.logger.debug('Suscripción cancelada', { eventType, subscriptionId });
            }
        } else {
            // Remover todas las suscripciones del evento
            this.events.delete(eventType);
            this.logger.debug('Todas las suscripciones canceladas', { eventType });
        }

        // Limpiar si no hay más suscripciones
        if (subscriptions && subscriptions.length === 0) {
            this.events.delete(eventType);
        }
    }

    // ========== EMISIÓN DE EVENTOS ==========

    /**
     * Emitir un evento
     */
    public async emit<K extends keyof MinisterioEvents>(
        eventType: K,
        data: MinisterioEvents[K],
        source?: string
    ): Promise<void> {
        const event: StoredEvent = {
            id: `event_${this.nextEventId++}`,
            eventType: eventType as string,
            timestamp: new Date(),
            source: source || 'unknown',
            data
        };

        // Guardar en historial
        this.addToHistory(event);

        // Log del evento
        this.logger.debug('Evento emitido', {
            eventType,
            eventId: event.id,
            source: event.source
        });

        // Obtener suscriptores
        const subscriptions = this.events.get(eventType as string);
        if (!subscriptions || subscriptions.length === 0) {
            this.logger.debug('No hay suscriptores para el evento', { eventType });
            return;
        }

        // Ejecutar callbacks
        const subscriptionsToExecute = [...subscriptions];
        const promises: Promise<void>[] = [];

        for (const subscription of subscriptionsToExecute) {
            try {
                // Filtrar por source si está especificado
                if (subscription.source && subscription.source !== event.source) {
                    continue;
                }

                const result = subscription.callback(data, event);
                if (result instanceof Promise) {
                    promises.push(result);
                }

                // Remover suscripciones 'once' después de ejecutar
                if (subscription.once) {
                    this.unsubscribe(eventType as string, subscription.id);
                }
            } catch (error) {
                this.logger.error('Error ejecutando callback', {
                    eventType,
                    subscriptionId: subscription.id,
                    error
                });

                // Emitir evento de error del sistema
                this.emitSync('sistema_error', {
                    mensaje: `Error en callback del evento ${eventType}`,
                    codigo: 'CALLBACK_ERROR',
                    modulo: 'EventManager',
                    timestamp: new Date(),
                    error
                });
            }
        }

        // Esperar callbacks asíncronos
        if (promises.length > 0) {
            await Promise.allSettled(promises);
        }
    }

    /**
     * Emitir evento de forma síncrona
     */
    public emitSync<K extends keyof MinisterioEvents>(
        eventType: K,
        data: MinisterioEvents[K],
        source?: string
    ): void {
        const event: StoredEvent = {
            id: `event_${this.nextEventId++}`,
            eventType: eventType as string,
            timestamp: new Date(),
            source: source || 'unknown',
            data
        };

        this.addToHistory(event);

        const subscriptions = this.events.get(eventType as string);
        if (!subscriptions || subscriptions.length === 0) return;

        const subscriptionsToExecute = [...subscriptions];

        for (const subscription of subscriptionsToExecute) {
            try {
                if (subscription.source && subscription.source !== event.source) {
                    continue;
                }

                subscription.callback(data, event);

                if (subscription.once) {
                    this.unsubscribe(eventType as string, subscription.id);
                }
            } catch (error) {
                this.logger.error('Error ejecutando callback síncrono', {
                    eventType,
                    subscriptionId: subscription.id,
                    error
                });
            }
        }
    }

    // ========== GESTIÓN DE HISTORIAL ==========

    /**
     * Añadir evento al historial
     */
    private addToHistory(event: StoredEvent): void {
        this.eventHistory.push(event);

        // Mantener tamaño máximo del historial
        if (this.eventHistory.length > this.maxHistorySize) {
            this.eventHistory = this.eventHistory.slice(-this.maxHistorySize);
        }
    }

    /**
     * Obtener historial de eventos
     */
    public getEventHistory(options: EventHistoryOptions = {}): StoredEvent[] {
        let filteredEvents = this.eventHistory;

        // Filtrar por tipo de evento
        if (options.eventType) {
            filteredEvents = filteredEvents.filter(event => 
                event.eventType === options.eventType
            );
        }

        // Filtrar por source
        if (options.source) {
            filteredEvents = filteredEvents.filter(event => 
                event.source === options.source
            );
        }

        // Filtrar por fechas
        if (options.startDate) {
            filteredEvents = filteredEvents.filter(event => 
                event.timestamp >= options.startDate!
            );
        }

        if (options.endDate) {
            filteredEvents = filteredEvents.filter(event => 
                event.timestamp <= options.endDate!
            );
        }

        // Aplicar límite
        if (options.limit && options.limit > 0) {
            filteredEvents = filteredEvents.slice(-options.limit);
        }

        return filteredEvents.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    }

    /**
     * Limpiar historial
     */
    public clearHistory(eventType?: string): void {
        if (eventType) {
            this.eventHistory = this.eventHistory.filter(event => 
                event.eventType !== eventType
            );
        } else {
            this.eventHistory = [];
        }

        this.logger.info('Historial limpiado', { eventType });
    }

    // ========== MÉTODOS DE UTILIDAD ==========

    /**
     * Verificar si hay suscriptores para un evento
     */
    public hasListeners(eventType: string): boolean {
        const subscriptions = this.events.get(eventType);
        return !!(subscriptions && subscriptions.length > 0);
    }

    /**
     * Obtener número de suscriptores
     */
    public getListenerCount(eventType: string): number {
        const subscriptions = this.events.get(eventType);
        return subscriptions ? subscriptions.length : 0;
    }

    /**
     * Obtener todos los tipos de eventos activos
     */
    public getActiveEventTypes(): string[] {
        return Array.from(this.events.keys());
    }

    /**
     * Obtener estadísticas del EventManager
     */
    public getStats(): {
        totalEventTypes: number;
        totalSubscriptions: number;
        totalHistoryEvents: number;
        activeEventTypes: string[];
    } {
        let totalSubscriptions = 0;
        this.events.forEach(subscriptions => {
            totalSubscriptions += subscriptions.length;
        });

        return {
            totalEventTypes: this.events.size,
            totalSubscriptions,
            totalHistoryEvents: this.eventHistory.length,
            activeEventTypes: this.getActiveEventTypes()
        };
    }

    /**
     * Configurar tamaño máximo del historial
     */
    public setMaxHistorySize(size: number): void {
        this.maxHistorySize = size;
        
        // Recortar historial actual si es necesario
        if (this.eventHistory.length > size) {
            this.eventHistory = this.eventHistory.slice(-size);
        }

        this.logger.info('Tamaño máximo del historial actualizado', { size });
    }

    // ========== MÉTODOS ESPECÍFICOS PARA MINISTERIO ==========

    /**
     * Emitir cambio de estado del ministerio
     */
    public emitEstadoCambiado(
        estadoAnterior: string,
        nuevoEstado: string,
        configuracion: any,
        ministerioId?: string
    ): void {
        this.emitSync('ministerio_estado_changed', {
            estadoAnterior,
            nuevoEstado,
            timestamp: new Date(),
            configuracion,
            ministerioId
        });
    }

    /**
     * Emitir fallo de validación de estado
     */
    public emitValidacionFallida(
        estadoAnterior: string,
        nuevoEstado: string,
        razon: string
    ): void {
        this.emitSync('estado_validation_failed', {
            estadoAnterior,
            nuevoEstado,
            razon,
            timestamp: new Date()
        });
    }

    /**
     * Emitir acción ejecutada
     */
    public emitAccionEjecutada(
        accion: string,
        estado: string,
        exito: boolean,
        usuario?: string
    ): void {
        this.emitSync('accion_ejecutada', {
            accion,
            estado,
            exito,
            timestamp: new Date(),
            usuario
        });
    }

    /**
     * Emitir error del sistema
     */
    public emitError(
        mensaje: string,
        modulo: string,
        codigo?: string,
        error?: any
    ): void {
        this.emitSync('sistema_error', {
            mensaje,
            codigo,
            modulo,
            timestamp: new Date(),
            error
        });
    }

 
    public emitWarning(
        mensaje: string,
        modulo: string,
        data?: any
    ): void {
        this.emitSync('sistema_warning', {
            mensaje,
            modulo,
            timestamp: new Date(),
            data
        });
    }

    
    public destroy(): void {
        this.events.clear();
        this.eventHistory = [];
        this.logger.info('EventManager destruido');
    }

    /**
     * Resetear instancia (solo para testing)
     */
    public static resetInstance(): void {
        if (EventManager.instance) {
            EventManager.instance.destroy();
            EventManager.instance = null as any;
        }
    }
}

// ========== EXPORT POR DEFECTO ==========
export default EventManager;