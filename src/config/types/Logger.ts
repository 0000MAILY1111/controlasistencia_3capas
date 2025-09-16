import colors from 'colors';

export type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';

export interface LogEntry {
    id: string;
    timestamp: Date;
    level: LogLevel;
    message: string;
    data?: any;
    context?: string;
    userId?: string;
    requestId?: string;
}

export interface LoggerConfig {
    level: LogLevel;
    enableConsole: boolean;
    enableFile: boolean;
    enableColors: boolean;
    enableTimestamp: boolean;
    enableContext: boolean;
    maxLogSize: number;
    retentionDays: number;
    format: 'simple' | 'detailed' | 'json';
}

export class Logger {
    private static instance: Logger;
    private logs: LogEntry[] = [];
    private config: LoggerConfig;
    private context: string = '';

    private constructor() {
        this.config = {
            level: (process.env.LOG_LEVEL as LogLevel) || 'INFO',
            enableConsole: true,
            enableFile: false, // En producción podría ser true
            enableColors: true,
            enableTimestamp: true,
            enableContext: true,
            maxLogSize: 10000,
            retentionDays: 30,
            format: 'detailed'
        };
    }

    public static getInstance(): Logger {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }

    // ========== MÉTODOS PRINCIPALES DE LOGGING ==========

    public debug(message: string, data?: any, context?: string): void {
        this.log('DEBUG', message, data, context);
    }

    public info(message: string, data?: any, context?: string): void {
        this.log('INFO', message, data, context);
    }

    public warn(message: string, data?: any, context?: string): void {
        this.log('WARN', message, data, context);
    }

    public error(message: string, data?: any, context?: string): void {
        this.log('ERROR', message, data, context);
    }

    private log(level: LogLevel, message: string, data?: any, context?: string): void {
        // Verificar si el nivel está habilitado
        if (!this.shouldLog(level)) {
            return;
        }

        const logEntry: LogEntry = {
            id: this.generateLogId(),
            timestamp: new Date(),
            level,
            message,
            data,
            context: context || this.context,
            userId: this.getCurrentUserId(),
            requestId: this.getCurrentRequestId()
        };

        // Agregar al array de logs
        this.addToLogs(logEntry);

        // Mostrar en consola si está habilitado
        if (this.config.enableConsole) {
            this.logToConsole(logEntry);
        }

        // Guardar en archivo si está habilitado
        if (this.config.enableFile) {
            this.logToFile(logEntry);
        }

        // Limpiar logs antiguos
        this.cleanupLogs();
    }

    private shouldLog(level: LogLevel): boolean {
        const levels: Record<LogLevel, number> = {
            'DEBUG': 0,
            'INFO': 1,
            'WARN': 2,
            'ERROR': 3
        };

        return levels[level] >= levels[this.config.level];
    }

    private logToConsole(entry: LogEntry): void {
        const formattedMessage = this.formatMessage(entry);
        
        if (this.config.enableColors) {
            this.logWithColors(entry.level, formattedMessage, entry.data);
        } else {
            console.log(formattedMessage, entry.data || '');
        }
    }

    private logWithColors(level: LogLevel, message: string, data?: any): void {
        const timestamp = new Date().toISOString();
        const prefix = this.config.enableTimestamp ? `[${timestamp}] ` : '';
        
        switch (level) {
            case 'DEBUG':
                console.log(colors.gray(`${prefix}🔍 DEBUG: ${message}`), data || '');
                break;
            case 'INFO':
                console.log(colors.cyan(`${prefix}ℹ️  INFO: ${message}`), data || '');
                break;
            case 'WARN':
                console.log(colors.yellow(`${prefix}⚠️  WARN: ${message}`), data || '');
                break;
            case 'ERROR':
                console.log(colors.red(`${prefix}❌ ERROR: ${message}`), data || '');
                break;
        }
    }

    private formatMessage(entry: LogEntry): string {
        switch (this.config.format) {
            case 'simple':
                return `${entry.level}: ${entry.message}`;
            
            case 'json':
                return JSON.stringify(entry);
            
            case 'detailed':
            default:
                const timestamp = this.config.enableTimestamp ? 
                    `[${entry.timestamp.toISOString()}] ` : '';
                const context = this.config.enableContext && entry.context ? 
                    `[${entry.context}] ` : '';
                const userId = entry.userId ? `[User:${entry.userId}] ` : '';
                const requestId = entry.requestId ? `[Req:${entry.requestId}] ` : '';
                
                return `${timestamp}${context}${userId}${requestId}${entry.level}: ${entry.message}`;
        }
    }

    private logToFile(entry: LogEntry): void {
        // En un entorno real, aquí escribirías a un archivo
        // Por ahora, solo simularemos
        console.log(`📁 [FILE] ${this.formatMessage(entry)}`);
    }

    private addToLogs(entry: LogEntry): void {
        this.logs.push(entry);
        
        // Mantener el tamaño máximo de logs en memoria
        if (this.logs.length > this.config.maxLogSize) {
            this.logs.shift();
        }
    }

    private cleanupLogs(): void {
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - this.config.retentionDays);
        
        this.logs = this.logs.filter(log => log.timestamp > cutoffDate);
    }

    // ========== CONTEXTO Y METADATOS ==========

    public setContext(context: string): void {
        this.context = context;
    }

    public clearContext(): void {
        this.context = '';
    }

    public withContext(context: string): Logger {
        const contextLogger = Object.create(this);
        contextLogger.context = context;
        return contextLogger;
    }

    private getCurrentUserId(): string | undefined {
        // En un entorno real, obtendrías esto del contexto de la request
        return process.env.CURRENT_USER_ID;
    }

    private getCurrentRequestId(): string | undefined {
        // En un entorno real, obtendrías esto del contexto de la request
        return process.env.CURRENT_REQUEST_ID;
    }

    private generateLogId(): string {
        return `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    // ========== MÉTODOS DE CONSULTA ==========

    public getLogs(level?: LogLevel, limit?: number): LogEntry[] {
        let filteredLogs = level ? 
            this.logs.filter(log => log.level === level) : 
            this.logs;

        if (limit) {
            filteredLogs = filteredLogs.slice(-limit);
        }

        return filteredLogs;
    }

    public getLogsByTimeRange(startDate: Date, endDate: Date): LogEntry[] {
        return this.logs.filter(log => 
            log.timestamp >= startDate && log.timestamp <= endDate
        );
    }

    public getLogsByContext(context: string): LogEntry[] {
        return this.logs.filter(log => log.context === context);
    }

    public searchLogs(query: string): LogEntry[] {
        const lowerQuery = query.toLowerCase();
        return this.logs.filter(log =>
            log.message.toLowerCase().includes(lowerQuery) ||
            (log.context && log.context.toLowerCase().includes(lowerQuery)) ||
            (typeof log.data === 'string' && log.data.toLowerCase().includes(lowerQuery))
        );
    }

    // ========== ESTADÍSTICAS ==========

    public getLogStats(): any {
        const stats = {
            total: this.logs.length,
            byLevel: {} as Record<LogLevel, number>,
            byContext: {} as Record<string, number>,
            oldest: this.logs.length > 0 ? this.logs[0].timestamp : null,
            newest: this.logs.length > 0 ? this.logs[this.logs.length - 1].timestamp : null
        };

        // Contar por nivel
        this.logs.forEach(log => {
            stats.byLevel[log.level] = (stats.byLevel[log.level] || 0) + 1;
            
            if (log.context) {
                stats.byContext[log.context] = (stats.byContext[log.context] || 0) + 1;
            }
        });

        return stats;
    }

    // ========== CONFIGURACIÓN ==========

    public updateConfig(newConfig: Partial<LoggerConfig>): void {
        this.config = { ...this.config, ...newConfig };
        this.info('Logger configuration updated', newConfig);
    }

    public getConfig(): LoggerConfig {
        return { ...this.config };
    }

    // ========== MÉTODOS ESPECIALES PARA IGLESIA ==========

    public logMinisterioAction(action: string, ministerioId: string, data?: any): void {
        this.info(`Ministerio ${action}`, {
            ministerioId,
            action,
            ...data
        }, 'MINISTERIO');
    }

    public logVisitanteAction(action: string, visitanteId: string, data?: any): void {
        this.info(`Visitante ${action}`, {
            visitanteId,
            action,
            ...data
        }, 'VISITANTE');
    }

    public logEventoAction(action: string, eventoId: string, data?: any): void {
        this.info(`Evento ${action}`, {
            eventoId,
            action,
            ...data
        }, 'EVENTO');
    }

    public logPatternUsage(patternName: string, operation: string, data?: any): void {
        this.debug(`Pattern ${patternName}: ${operation}`, data, 'PATTERN');
    }

    // ========== LIMPIEZA ==========

    public clearLogs(): void {
        this.logs = [];
        this.info('Logs cleared');
    }

    public exportLogs(format: 'json' | 'csv' = 'json'): string {
        if (format === 'json') {
            return JSON.stringify(this.logs, null, 2);
        }
        
        // CSV export
        const headers = 'id,timestamp,level,message,context,userId,requestId';
        const rows = this.logs.map(log => 
            `"${log.id}","${log.timestamp.toISOString()}","${log.level}","${log.message}","${log.context || ''}","${log.userId || ''}","${log.requestId || ''}"`
        );
        
        return [headers, ...rows].join('\n');
    }
}