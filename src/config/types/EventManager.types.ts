// ==========================================
// 📄 src/types/EventManager.types.ts
// Tipos e interfaces específicas para EventManager
// ==========================================

// ========== INTERFACES BASE PARA OBSERVER PATTERN ==========

/**
 * Interface base para observadores
 */
export interface IObserver<T> {
    update(data: T): void;
    getId?(): string;
}

/**
 * Interface para el sujeto observable
 */
export interface ISubject<T> {
    subscribe(observer: IObserver<T>): void;
    unsubscribe(observer: IObserver<T>): void;
    notify(data: T): void;
}

/**
 * Callback function type para eventos
 */
export type EventCallback<T = any> = (data: T) => void;

// ========== ESTRUCTURAS DE EVENTOS ==========

/**
 * Estructura de un evento
 */
export interface ObserverEvent<T> {
    type: string;
    data: T;
    timestamp: Date;
    source?: string;
    id?: string;
    priority?: EventPriority;
    metadata?: Record<string, any>;
}

/**
 * Prioridad de eventos
 */
export type EventPriority = 'low' | 'normal' | 'high' | 'critical';

/**
 * Estado de un evento
 */
export type EventStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';

// ========== SUSCRIPCIONES ==========

/**
 * Información de una suscripción
 */
export interface ObserverSubscription {
    id: string;
    eventType: string;
    observer: IObserver<any>;
    active: boolean;
    created: Date;
    lastTriggered?: Date;
    triggerCount: number;
    options?: SubscriptionOptions;
}

/**
 * Opciones para suscripciones
 */
export interface SubscriptionOptions {
    once?: boolean;          // Se ejecuta solo una vez
    priority?: EventPriority; // Prioridad de ejecución
    condition?: (data: any) => boolean; // Condición para ejecutar
    throttle?: number;       // Throttle en ms
    debounce?: number;       // Debounce en ms
    maxTriggers?: number;    // Máximo número de ejecuciones
    context?: string;        // Contexto específico
}

// ========== CONFIGURACIÓN ==========

/**
 * Configuración del EventManager
 */
export interface EventConfig {
    enableHistory: boolean;
    maxHistorySize: number;
    enableAsync: boolean;
    errorHandling: ErrorHandlingStrategy;
    enableMetrics: boolean;
    enableThrottling: boolean;
    defaultThrottle: number;
    enableDebug: boolean;
    maxListenersPerEvent: number;
    enableWildcardEvents: boolean;
}

/**
 * Estrategias de manejo de errores
 */
export type ErrorHandlingStrategy = 'ignore' | 'log' | 'throw' | 'collect';

// ========== MÉTRICAS Y ESTADÍSTICAS ==========

/**
 * Métricas del EventManager
 */
export interface EventManagerMetrics {
    totalEvents: number;
    totalSubscriptions: number;
    activeSubscriptions: number;
    eventsByType: Record<string, number>;
    subscriptionsByType: Record<string, number>;
    averageExecutionTime: number;
    errorCount: number;
    errorRate: number;
    peakEventsPerSecond: number;
    memoryUsage: {
        events: number;
        subscriptions: number;
        history: number;
    };
}

/**
 * Estadísticas de un evento específico
 */
export interface EventTypeStats {
    eventType: string;
    totalEmitted: number;
    totalListeners: number;
    averageListeners: number;
    averageExecutionTime: number;
    lastEmitted?: Date;
    errorCount: number;
    peakListeners: number;
}

// ========== FILTROS Y CONSULTAS ==========

/**
 * Filtros para consultar eventos
 */
export interface EventFilter {
    eventType?: string | string[];
    startDate?: Date;
    endDate?: Date;
    source?: string;
    priority?: EventPriority;
    status?: EventStatus;
    limit?: number;
    offset?: number;
}

/**
 * Filtros para consultar suscripciones
 */
export interface SubscriptionFilter {
    eventType?: string;
    active?: boolean;
    createdAfter?: Date;
    createdBefore?: Date;
    context?: string;
    minTriggers?: number;
    maxTriggers?: number;
}

// ========== EVENTOS DEL SISTEMA ==========

/**
 * Eventos internos del EventManager
 */
export interface SystemEvents {
    'subscription_created': { subscription: ObserverSubscription };
    'subscription_removed': { subscriptionId: string; eventType: string };
    'event_emitted': { event: ObserverEvent<any> };
    'listener_executed': { subscriptionId: string; duration: number; success: boolean };
    'listener_error': { subscriptionId: string; error: Error; event: ObserverEvent<any> };
    'history_cleared': { clearedCount: number };
    'config_updated': { oldConfig: EventConfig; newConfig: EventConfig };
    'metrics_collected': { metrics: EventManagerMetrics };
}

// ========== PATRONES DE EVENTOS ESPECÍFICOS DEL DOMINIO ==========

/**
 * Eventos específicos para el sistema de la iglesia
 */
export interface IglesiaEventTypes {
    // Eventos de Ministerio
    'ministerio_created': { ministerio: any; timestamp: Date };
    'ministerio_updated': { ministerio: any; changes: any; timestamp: Date };
    'ministerio_deleted': { ministerioId: string; timestamp: Date };
    'ministerio_estado_changed': { ministerioId: string; estadoAnterior: string; nuevoEstado: string };
    
    // Eventos de Visitante
    'visitante_registered': { visitante: any; timestamp: Date };
    'visitante_updated': { visitante: any; changes: any; timestamp: Date };
    'visitante_converted': { visitanteId: string; miembroId: string; timestamp: Date };
    'seguimiento_programado': { visitanteId: string; fechaSeguimiento: Date };
    
    // Eventos de Evento
    'evento_created': { evento: any; timestamp: Date };
    'evento_updated': { evento: any; changes: any; timestamp: Date };
    'evento_cancelled': { eventoId: string; razon: string; timestamp: Date };
    'evento_completed': { eventoId: string; asistencia: number; timestamp: Date };
    
    // Eventos de Miembro
    'miembro_added': { miembro: any; timestamp: Date };
    'miembro_updated': { miembro: any; changes: any; timestamp: Date };
    'miembro_deactivated': { miembroId: string; razon: string; timestamp: Date };
    
    // Eventos de Formulario
    'form_field_changed': { field: string; oldValue: any; newValue: any; formId: string };
    'form_validated': { formId: string; isValid: boolean; errors: any[] };
    'form_submitted': { formId: string; data: any; timestamp: Date };
    
    // Eventos de Factory Pattern
    'factory_object_created': { factoryType: string; objectType: string; objectId: string };
    'factory_configuration_loaded': { factoryType: string; configuration: any };
    
    // Eventos de State Pattern
    'state_changed': { entityId: string; entityType: string; fromState: string; toState: string };
    'state_transition_invalid': { entityId: string; fromState: string; toState: string; reason: string };
    
    // Eventos de Validation
    'validation_started': { entityType: string; entityId?: string };
    'validation_completed': { entityType: string; entityId?: string; isValid: boolean; errors: any[] };
    'validation_error': { entityType: string; field: string; error: string };
    
    // Eventos de Sistema
    'system_started': { timestamp: Date; version: string };
    'system_shutdown': { timestamp: Date; graceful: boolean };
    'database_connected': { database: string; timestamp: Date };
    'database_error': { error: string; timestamp: Date };
    
    // Eventos de Usuario
    'user_logged_in': { userId: string; timestamp: Date };
    'user_logged_out': { userId: string; timestamp: Date };
    'user_action': { userId: string; action: string; entityType: string; entityId: string };
}

// ========== UTILIDADES DE TIPO ==========

/**
 * Extract event data type from event type
 */
export type EventData<T extends keyof IglesiaEventTypes> = IglesiaEventTypes[T];

/**
 * Event handler type
 */
export type EventHandler<T extends keyof IglesiaEventTypes> = (data: EventData<T>) => void | Promise<void>;

/**
 * Wildcard event type
 */
export type WildcardEventType = `${string}:*` | `*:${string}` | '*';

/**
 * Union type of all event types
 */
export type AllEventTypes = keyof IglesiaEventTypes | WildcardEventType;

// ========== INTERFACES PARA IMPLEMENTACIÓN ==========

/**
 * Interface para clases que pueden emitir eventos
 */
export interface IEventEmitter {
    emit<T extends keyof IglesiaEventTypes>(eventType: T, data: EventData<T>): void;
    emit(eventType: string, data: any): void;
}

/**
 * Interface para clases que pueden escuchar eventos
 */
export interface IEventListener {
    listen<T extends keyof IglesiaEventTypes>(eventType: T, handler: EventHandler<T>): string;
    listen(eventType: string, handler: EventCallback): string;
    unlisten(subscriptionId: string): void;
}

// ========== DECORATORS Y METADATA ==========

/**
 * Metadata para decoradores de eventos
 */
export interface EventDecoratorMetadata {
    eventType: string;
    options?: SubscriptionOptions;
    target: any;
    propertyKey: string;
    method: Function;
}

/**
 * Opciones para el decorador @EventHandler
 */
export interface EventHandlerOptions extends SubscriptionOptions {
    autoSubscribe?: boolean;
    validateData?: (data: any) => boolean;
}

// ========== MIDDLEWARE Y PLUGINS ==========

/**
 * Interface para middleware de eventos
 */
export interface EventMiddleware {
    name: string;
    priority: number;
    beforeEmit?(event: ObserverEvent<any>): ObserverEvent<any> | null;
    afterEmit?(event: ObserverEvent<any>, result: any): void;
    onError?(event: ObserverEvent<any>, error: Error): void;
}

/**
 * Interface para plugins del EventManager
 */
export interface EventManagerPlugin {
    name: string;
    version: string;
    install(eventManager: any): void;
    uninstall(eventManager: any): void;
    config?: Record<string, any>;
}

// ========== RESPUESTAS Y RESULTADOS ==========

/**
 * Resultado de emitir un evento
 */
export interface EmitResult {
    eventId: string;
    eventType: string;
    listenersNotified: number;
    executionTime: number;
    errors: Array<{ subscriptionId: string; error: Error }>;
    success: boolean;
}

/**
 * Resultado de suscribirse a un evento
 */
export interface SubscribeResult {
    subscriptionId: string;
    eventType: string;
    success: boolean;
    error?: string;
}

// ========== CONSTANTES DE TIPO ==========

/**
 * Eventos reservados del sistema
 */
export const SYSTEM_EVENTS = {
    SUBSCRIPTION_CREATED: 'subscription_created',
    SUBSCRIPTION_REMOVED: 'subscription_removed',
    EVENT_EMITTED: 'event_emitted',
    LISTENER_EXECUTED: 'listener_executed',
    LISTENER_ERROR: 'listener_error',
    HISTORY_CLEARED: 'history_cleared',
    CONFIG_UPDATED: 'config_updated',
    METRICS_COLLECTED: 'metrics_collected'
} as const;

/**
 * Prioridades de evento
 */
export const EVENT_PRIORITIES = {
    LOW: 'low',
    NORMAL: 'normal',
    HIGH: 'high',
    CRITICAL: 'critical'
} as const;

/**
 * Estrategias de manejo de errores
 */
export const ERROR_STRATEGIES = {
    IGNORE: 'ignore',
    LOG: 'log',
    THROW: 'throw',
    COLLECT: 'collect'
} as const;

// ========== EXPORT TYPES PARA FÁCIL IMPORTACIÓN ==========

export type {
    IObserver as Observer,
    ISubject as Subject,
    EventCallback as Callback,
    ObserverEvent as Event,
    ObserverSubscription as Subscription,
    EventConfig as Config,
    EventManagerMetrics as Metrics,
    IEventEmitter as Emitter,
    IEventListener as Listener
};