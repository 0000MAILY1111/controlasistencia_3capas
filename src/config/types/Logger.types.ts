// ==========================================
// 📄 src/types/Logger.types.ts
// Tipos e interfaces específicas para Logger
// ==========================================

// ========== NIVELES DE LOG ==========

/**
 * Niveles de logging disponibles
 */
export type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL';

/**
 * Mapeo numérico de niveles para comparación
 */
export const LOG_LEVELS: Record<LogLevel, number> = {
    'DEBUG': 0,
    'INFO': 1,
    'WARN': 2,
    'ERROR': 3,
    'FATAL': 4
} as const;

// ========== ESTRUCTURA DE LOG ENTRY ==========

/**
 * Entrada de log básica
 */
export interface LogEntry {
    id: string;
    timestamp: Date;
    level: LogLevel;
    message: string;
    data?: any;
    context?: string;
    userId?: string;
    requestId?: string;
    sessionId?: string;
    traceId?: string;
    spanId?: string;
    module?: string;
    function?: string;
    line?: number;
    file?: string;
    stack?: string;
    duration?: number;
    tags?: string[];
    metadata?: Record<string, any>;
}

/**
 * Entrada de log extendida con información adicional
 */
export interface ExtendedLogEntry extends LogEntry {
    hostname?: string;
    pid?: number;
    environment?: string;
    version?: string;
    buildId?: string;
    correlationId?: string;
    parentRequestId?: string;
    userAgent?: string;
    ipAddress?: string;
    location?: GeolocationData;
    device?: DeviceInfo;
}

/**
 * Información de geolocalización
 */
export interface GeolocationData {
    country?: string;
    region?: string;
    city?: string;
    latitude?: number;
    longitude?: number;
    timezone?: string;
}

/**
 * Información del dispositivo
 */
export interface DeviceInfo {
    type: 'desktop' | 'mobile' | 'tablet' | 'server';
    os?: string;
    browser?: string;
    version?: string;
    screen?: {
        width: number;
        height: number;
    };
}

// ========== CONFIGURACIÓN DEL LOGGER ==========

/**
 * Configuración principal del Logger
 */
export interface LoggerConfig {
    level: LogLevel;
    enableConsole: boolean;
    enableFile: boolean;
    enableRemote: boolean;
    enableColors: boolean;
    enableTimestamp: boolean;
    enableContext: boolean;
    enableStackTrace: boolean;
    enableMetrics: boolean;
    enableSampling: boolean;
    maxLogSize: number;
    retentionDays: number;
    format: LogFormat;
    fileConfig?: FileLogConfig;
    remoteConfig?: RemoteLogConfig;
    samplingConfig?: SamplingConfig;
    performanceConfig?: PerformanceConfig;
}

/**
 * Formatos de log disponibles
 */
export type LogFormat = 'simple' | 'detailed' | 'json' | 'structured' | 'custom';

/**
 * Configuración para logs en archivo
 */
export interface FileLogConfig {
    enabled: boolean;
    path: string;
    filename: string;
    maxFileSize: number;
    maxFiles: number;
    rotateDaily: boolean;
    compress: boolean;
    datePattern?: string;
    auditFile?: string;
}

/**
 * Configuración para logs remotos
 */
export interface RemoteLogConfig {
    enabled: boolean;
    endpoint: string;
    apiKey?: string;
    batchSize: number;
    flushInterval: number;
    retryAttempts: number;
    timeout: number;
    compression: boolean;
    headers?: Record<string, string>;
}

/**
 * Configuración de sampling
 */
export interface SamplingConfig {
    enabled: boolean;
    rate: number; // 0.0 to 1.0
    rules: SamplingRule[];
}

/**
 * Regla de sampling
 */
export interface SamplingRule {
    level: LogLevel;
    context?: string;
    rate: number;
    condition?: (entry: LogEntry) => boolean;
}

/**
 * Configuración de performance logging
 */
export interface PerformanceConfig {
    enabled: boolean;
    threshold: number; // ms
    includeStackTrace: boolean;
    trackMemory: boolean;
    trackCPU: boolean;
}

// ========== CONTEXTO Y METADATOS ==========

/**
 * Contexto general de logging
 */
export interface LoggerContext {
    userId?: string;
    requestId?: string;
    sessionId?: string;
    traceId?: string;
    spanId?: string;
    correlationId?: string;
    ipAddress?: string;
    userAgent?: string;
    module?: string;
    component?: string;
    operation?: string;
    version?: string;
    environment?: string;
    buildId?: string;
    tags?: string[];
    custom?: Record<string, any>;
}

/**
 * Contexto específico para el dominio de la iglesia
 */
export interface IglesiaLoggerContext extends LoggerContext {
    ministerioId?: string;
    eventoId?: string;
    visitanteId?: string;
    miembroId?: string;
    membresia?: string;
    tipoEvento?: string;
    areaMinisterial?: string;
    cargo?: string;
    estado?: string;
    accion?: IglesiaAction;
    formulario?: string;
    patron?: DesignPattern;
}

/**
 * Acciones específicas del dominio iglesia
 */
export type IglesiaAction = 
    | 'created' | 'updated' | 'deleted' | 'activated' | 'deactivated'
    | 'registered' | 'converted' | 'assigned' | 'unassigned'
    | 'validated' | 'submitted' | 'approved' | 'rejected'
    | 'scheduled' | 'completed' | 'cancelled';

/**
 * Patrones de diseño para logging
 */
export type DesignPattern = 
    | 'Factory' | 'Singleton' | 'Observer' | 'Strategy' | 'State'
    | 'Command' | 'Builder' | 'Decorator' | 'Facade' | 'Chain'
    | 'Template' | 'Adapter' | 'Proxy' | 'Composite';

// ========== MÉTRICAS Y ESTADÍSTICAS ==========

/**
 * Métricas del Logger
 */
export interface LoggerMetrics {
    totalLogs: number;
    logsByLevel: Record<LogLevel, number>;
    logsByContext: Record<string, number>;
    logsByHour: Record<string, number>;
    logsByDay: Record<string, number>;
    errorRate: number;
    averageLogsPerMinute: number;
    averageLogsPerSecond: number;
    peakLogsPerSecond: number;
    memoryUsage: LoggerMemoryUsage;
    performance: LoggerPerformanceMetrics;
    sampling: SamplingMetrics;
}

/**
 * Uso de memoria del Logger
 */
export interface LoggerMemoryUsage {
    totalEntries: number;
    memorySize: number; // bytes
    averageEntrySize: number; // bytes
    largestEntry: number; // bytes
    bufferSize: number; // bytes
    cacheSize: number; // bytes
}

/**
 * Métricas de performance del Logger
 */
export interface LoggerPerformanceMetrics {
    averageLogTime: number; // ms
    slowestLogTime: number; // ms
    fastestLogTime: number; // ms
    totalLogTime: number; // ms
    throughput: number; // logs per second
    queueSize: number;
    droppedLogs: number;
    failedWrites: number;
}

/**
 * Métricas de sampling
 */
export interface SamplingMetrics {
    totalEvaluated: number;
    totalSampled: number;
    samplingRate: number;
    ruleMatches: Record<string, number>;
}

// ========== FILTROS Y CONSULTAS ==========

/**
 * Filtros para consultar logs
 */
export interface LogFilter {
    level?: LogLevel | LogLevel[];
    startDate?: Date;
    endDate?: Date;
    context?: string | string[];
    userId?: string;
    requestId?: string;
    sessionId?: string;
    module?: string;
    search?: string;
    tags?: string[];
    limit?: number;
    offset?: number;
    sortBy?: LogSortField;
    sortOrder?: 'asc' | 'desc';
    includeData?: boolean;
    includeStack?: boolean;
}

/**
 * Campos disponibles para ordenar logs
 */
export type LogSortField = 'timestamp' | 'level' | 'context' | 'message' | 'duration';

/**
 * Opciones de búsqueda avanzada
 */
export interface LogSearchOptions extends LogFilter {
    fuzzy?: boolean;
    regex?: boolean;
    caseSensitive?: boolean;
    fields?: string[]; // campos específicos donde buscar
    highlight?: boolean;
    aggregations?: LogAggregation[];
}

/**
 * Agregaciones para análisis de logs
 */
export interface LogAggregation {
    field: string;
    type: 'count' | 'sum' | 'avg' | 'min' | 'max' | 'distinct';
    interval?: string; // para agregaciones temporales
}

// ========== ALERTAS Y NOTIFICACIONES ==========

/**
 * Configuración de alertas
 */
export interface AlertConfig {
    enabled: boolean;
    rules: AlertRule[];
    channels: AlertChannel[];
    throttling: AlertThrottling;
}

/**
 * Regla de alerta
 */
export interface AlertRule {
    id: string;
    name: string;
    enabled: boolean;
    condition: AlertCondition;
    severity: AlertSeverity;
    message: string;
    channels: string[];
    metadata?: Record<string, any>;
}

/**
 * Condición de alerta
 */
export interface AlertCondition {
    level?: LogLevel;
    pattern?: string;
    threshold?: {
        count: number;
        timeWindow: number; // minutes
    };
    errorRate?: {
        percentage: number;
        timeWindow: number; // minutes
    };
    custom?: (logs: LogEntry[]) => boolean;
}

/**
 * Severidad de alerta
 */
export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';

/**
 * Canal de alerta
 */
export interface AlertChannel {
    id: string;
    type: 'email' | 'slack' | 'webhook' | 'sms';
    config: Record<string, any>;
    enabled: boolean;
}

/**
 * Configuración de throttling para alertas
 */
export interface AlertThrottling {
    enabled: boolean;
    defaultCooldown: number; // minutes
    rules: Record<string, number>; // rule id -> cooldown
}

// ========== TRANSPORTS Y OUTPUTS ==========

/**
 * Interface para transports de log
 */
export interface LogTransport {
    name: string;
    level: LogLevel;
    enabled: boolean;
    write(entry: LogEntry): Promise<void> | void;
    close?(): Promise<void> | void;
    flush?(): Promise<void> | void;
}

/**
 * Configuración de transport
 */
export interface TransportConfig {
    type: TransportType;
    level: LogLevel;
    format: LogFormat;
    options: Record<string, any>;
}

/**
 * Tipos de transport disponibles
 */
export type TransportType = 
    | 'console' | 'file' | 'http' | 'websocket' 
    | 'database' | 'elasticsearch' | 'kafka' | 'redis';

// ========== FORMATTERS ==========

/**
 * Interface para formateadores de log
 */
export interface LogFormatter {
    format(entry: LogEntry): string;
}

/**
 * Opciones para formateo personalizado
 */
export interface CustomFormatOptions {
    template: string;
    dateFormat?: string;
    colorize?: boolean;
    includeLevel?: boolean;
    includeTimestamp?: boolean;
    includeContext?: boolean;
    includeData?: boolean;
    includeStack?: boolean;
    maxDataLength?: number;
    prettyPrint?: boolean;
}

// ========== DECORADORES Y MIDDLEWARE ==========

/**
 * Opciones para el decorador @Log
 */
export interface LogDecoratorOptions {
    level?: LogLevel;
    context?: string;
    includeArgs?: boolean;
    includeResult?: boolean;
    includeExecutionTime?: boolean;
    includeMemory?: boolean;
    onError?: boolean;
    skipIf?: (args: any[]) => boolean;
    transform?: (args: any[]) => any;
}

/**
 * Middleware para procesamiento de logs
 */
export interface LogMiddleware {
    name: string;
    priority: number;
    process(entry: LogEntry): LogEntry | null;
}

// ========== UTILIDADES Y HELPERS ==========

/**
 * Resultado de operación de log
 */
export interface LogResult {
    success: boolean;
    entryId?: string;
    error?: string;
    timestamp: Date;
    processingTime: number;
}

/**
 * Estadísticas de un contexto específico
 */
export interface ContextStats {
    context: string;
    totalLogs: number;
    logsByLevel: Record<LogLevel, number>;
    firstLog: Date;
    lastLog: Date;
    averageLogsPerHour: number;
    errorRate: number;
}

/**
 * Información de performance de una operación
 */
export interface PerformanceInfo {
    operation: string;
    startTime: Date;
    endTime: Date;
    duration: number;
    memoryBefore: number;
    memoryAfter: number;
    memoryDelta: number;
    cpuBefore?: number;
    cpuAfter?: number;
    metadata?: Record<string, any>;
}

// ========== EVENTOS DE LOGGER ==========

/**
 * Eventos que puede emitir el Logger
 */
export interface LoggerEvents {
    'log_written': { entry: LogEntry; transport: string };
    'log_error': { entry: LogEntry; error: Error; transport: string };
    'alert_triggered': { rule: AlertRule; logs: LogEntry[] };
    'transport_error': { transport: string; error: Error };
    'buffer_full': { bufferSize: number; droppedLogs: number };
    'config_updated': { oldConfig: LoggerConfig; newConfig: LoggerConfig };
    'metrics_collected': { metrics: LoggerMetrics };
    'sampling_applied': { original: LogEntry; sampled: boolean; rule?: SamplingRule };
}

// ========== CONSTANTES ==========

/**
 * Colores para niveles de log (ANSI codes)
 */
export const LOG_COLORS: Record<LogLevel, string> = {
    DEBUG: '\x1b[36m',   // Cyan
    INFO: '\x1b[32m',    // Green
    WARN: '\x1b[33m',    // Yellow
    ERROR: '\x1b[31m',   // Red
    FATAL: '\x1b[35m'    // Magenta
} as const;

/**
 * Símbolos para niveles de log
 */
export const LOG_SYMBOLS: Record<LogLevel, string> = {
    DEBUG: '🔍',
    INFO: 'ℹ️',
    WARN: '⚠️',
    ERROR: '❌',
    FATAL: '💀'
} as const;

/**
 * Contextos predefinidos para el sistema de la iglesia
 */
export const IGLESIA_CONTEXTS = {
    MINISTERIO: 'MINISTERIO',
    VISITANTE: 'VISITANTE',
    EVENTO: 'EVENTO',
    MIEMBRO: 'MIEMBRO',
    MEMBRESIA: 'MEMBRESIA',
    AUTHENTICATION: 'AUTH',
    VALIDATION: 'VALIDATION',
    PATTERN: 'PATTERN',
    FACTORY: 'FACTORY',
    STATE: 'STATE',
    OBSERVER: 'OBSERVER',
    COMMAND: 'COMMAND',
    DATABASE: 'DATABASE',
    API: 'API',
    SYSTEM: 'SYSTEM'
} as const;

// ========== EXPORT TYPES PARA FÁCIL IMPORTACIÓN ==========

export type {
    LogEntry as Entry,
    ExtendedLogEntry as ExtendedEntry,
    LoggerConfig as Config,
    LoggerContext as Context,
    IglesiaLoggerContext as IglesiaContext,
    LoggerMetrics as Metrics,
    LogFilter as Filter,
    LogSearchOptions as SearchOptions,
    AlertConfig as Alerts,
    LogTransport as Transport,
    LogFormatter as Formatter,
}