///clase adicional (algunas funciones y mmetodos para los patrones de diseño)

// ==========================================
// 📄 src/types/patterns.types.ts
// Tipos e interfaces para todos los patrones de diseño
// Sistema Iglesia Bienaventuranzas
// ==========================================

// ==========================================
// INTERFACES BASE PARA PATRONES
// ==========================================

/**
 * Interface base para todos los comandos (Command Pattern)
 */
export interface ICommand {
    execute(): boolean | Promise<boolean>;
    undo(): boolean | Promise<boolean>;
    getDescription?(): string;
}

/**
 * Interface para el Observer Pattern
 */
export interface IObserver<T> {
    update(data: T): void;
    getId?(): string;
}

/**
 * Interface para el Subject en Observer Pattern
 */
export interface ISubject<T> {
    subscribe(observer: IObserver<T>): void;
    unsubscribe(observer: IObserver<T>): void;
    notify(data: T): void;
}

/**
 * Interface para Strategy Pattern
 */
export interface IStrategy<TInput, TOutput> {
    execute(input: TInput): TOutput | Promise<TOutput>;
    getName(): string;
    isApplicable?(input: TInput): boolean;
}

/**
 * Interface para State Pattern
 */
export interface IState<T> {
    handle(context: T): void;
    getName(): string;
    canTransitionTo?(nextState: string): boolean;
}

/**
 * Interface para Builder Pattern
 */
export interface IBuilder<T> {
    build(): T;
    reset(): this;
}

/**
 * Interface para Factory Pattern
 */
export interface IFactory<T> {
    create(type: string, data?: any): T;
    getSupportedTypes(): string[];
}

/**
 * Interface para Template Method Pattern
 */
export interface ITemplateMethod<TInput, TOutput> {
    execute(input: TInput): TOutput | Promise<TOutput>;
}

/**
 * Interface para Chain of Responsibility Pattern
 */
export interface IHandler<T> {
    handle(request: T): boolean | Promise<boolean>;
    setNext(handler: IHandler<T>): IHandler<T>;
}

/**
 * Interface para Decorator Pattern
 */
export interface IComponent<T> {
    operation(): T;
    getDescription(): string;
}

/**
 * Interface para Facade Pattern
 */
export interface IFacade {
    performOperation(operation: string, data?: any): any;
    getAvailableOperations(): string[];
}

// ==========================================
// TIPOS ESPECÍFICOS PARA VALIDACIÓN
// ==========================================

/**
 * Resultado de validación usado en Strategy Pattern
 */
export interface ValidationResult {
    isValid: boolean;
    message: string;
    errors?: string[];
    warnings?: string[];
    field?: string;
}

/**
 * Configuración para validadores
 */
export interface ValidationConfig {
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
    customValidator?: (value: any) => boolean;
}

/**
 * Contexto de validación
 */
export interface ValidationContext {
    field: string;
    value: any;
    config: ValidationConfig;
    entity?: any;
}

// ==========================================
// TIPOS PARA COMMAND PATTERN
// ==========================================

/**
 * Metadatos del comando
 */
export interface CommandMetadata {
    id: string;
    timestamp: Date;
    userId?: string;
    description: string;
    entityType: string;
    entityId?: string;
}

/**
 * Resultado de ejecución de comando
 */
export interface CommandResult {
    success: boolean;
    data?: any;
    error?: string;
    metadata: CommandMetadata;
}

/**
 * Configuración del Command Invoker
 */
export interface CommandInvokerConfig {
    maxHistorySize: number;
    enableLogging: boolean;
    enableUndo: boolean;
    enableRedo: boolean;
}

// ==========================================
// TIPOS PARA STATE PATTERN
// ==========================================

/**
 * Contexto para State Pattern
 */
export interface StateContext<T> {
    currentState: IState<T>;
    setState(state: IState<T>): void;
    getStateName(): string;
    canTransitionTo(stateName: string): boolean;
}

/**
 * Transición de estado
 */
export interface StateTransition {
    from: string;
    to: string;
    trigger: string;
    condition?: (context: any) => boolean;
}

/**
 * Configuración de máquina de estados
 */
export interface StateMachineConfig {
    initialState: string;
    states: string[];
    transitions: StateTransition[];
}

// ==========================================
// TIPOS PARA OBSERVER PATTERN
// ==========================================

/**
 * Evento para Observer Pattern
 */
export interface ObserverEvent<T> {
    type: string;
    data: T;
    timestamp: Date;
    source?: string;
}

/**
 * Configuración de eventos
 */
export interface EventConfig {
    enableHistory: boolean;
    maxHistorySize: number;
    enableAsync: boolean;
    errorHandling: 'ignore' | 'log' | 'throw';
}

/**
 * Suscripción de observador
 */
export interface ObserverSubscription {
    id: string;
    eventType: string;
    observer: IObserver<any>;
    active: boolean;
    created: Date;
}

// ==========================================
// TIPOS PARA FACTORY PATTERN
// ==========================================

/**
 * Configuración de Factory
 */
export interface FactoryConfig<T> {
    defaultType: string;
    supportedTypes: Record<string, () => T>;
    validation?: (type: string, data: any) => ValidationResult;
}

/**
 * Registro de Factory
 */
export interface FactoryRegistry {
    name: string;
    type: string;
    creator: Function;
    metadata?: any;
}

// ==========================================
// TIPOS PARA STRATEGY PATTERN
// ==========================================

/**
 * Contexto de Strategy
 */
export interface StrategyContext<TInput, TOutput> {
    strategy: IStrategy<TInput, TOutput>;
    setStrategy(strategy: IStrategy<TInput, TOutput>): void;
    executeStrategy(input: TInput): TOutput | Promise<TOutput>;
}

/**
 * Registro de Strategy
 */
export interface StrategyRegistry<TInput, TOutput> {
    name: string;
    strategy: IStrategy<TInput, TOutput>;
    priority?: number;
    conditions?: (input: TInput) => boolean;
}

// ==========================================
// TIPOS PARA BUILDER PATTERN
// ==========================================

/**
 * Configuración de Builder
 */
export interface BuilderConfig {
    validateOnBuild: boolean;
    allowPartialBuild: boolean;
    requiredFields: string[];
    defaultValues: Record<string, any>;
}

/**
 * Resultado de construcción
 */
export interface BuildResult<T> {
    success: boolean;
    data?: T;
    errors?: string[];
    warnings?: string[];
}

// ==========================================
// TIPOS PARA CHAIN OF RESPONSIBILITY
// ==========================================

/**
 * Contexto de Chain of Responsibility
 */
export interface ChainContext<T> {
    request: T;
    handled: boolean;
    result?: any;
    metadata: Record<string, any>;
}

/**
 * Configuración de cadena
 */
export interface ChainConfig {
    stopOnFirstHandler: boolean;
    enableLogging: boolean;
    timeout?: number;
}

// ==========================================
// TIPOS PARA DECORATOR PATTERN
// ==========================================

/**
 * Configuración de Decorator
 */
export interface DecoratorConfig {
    name: string;
    priority: number;
    enabled: boolean;
    metadata?: Record<string, any>;
}

/**
 * Resultado de decoración
 */
export interface DecoratorResult<T> {
    originalValue: T;
    decoratedValue: T;
    decorators: string[];
    metadata: Record<string, any>;
}

// ==========================================
// TIPOS PARA TEMPLATE METHOD PATTERN
// ==========================================

/**
 * Configuración de Template Method
 */
export interface TemplateMethodConfig {
    enableHooks: boolean;
    validateSteps: boolean;
    logExecution: boolean;
}

/**
 * Paso del template method
 */
export interface TemplateStep<T> {
    name: string;
    execute: (context: T) => any | Promise<any>;
    optional: boolean;
    order: number;
}

/**
 * Contexto de ejecución del template
 */
export interface TemplateContext<T> {
    input: T;
    currentStep: string;
    results: Record<string, any>;
    errors: string[];
    metadata: Record<string, any>;
}

// ==========================================
// TIPOS PARA FACADE PATTERN
// ==========================================

/**
 * Operación de Facade
 */
export interface FacadeOperation {
    name: string;
    description: string;
    parameters: Record<string, any>;
    returnType: string;
}

/**
 * Configuración de Facade
 */
export interface FacadeConfig {
    enableCaching: boolean;
    enableLogging: boolean;
    timeout: number;
    retryAttempts: number;
}

// ==========================================
// TIPOS ESPECÍFICOS DEL DOMINIO IGLESIA
// ==========================================

/**
 * Tipos específicos para ministerios
 */
export type AreaMinisterial = 'Predicacion' | 'Adoracion' | 'Jovenes' |'Niños' | 'Familias' | 'Mujeres' |  'Hombres' | 'Misiones' | 'Evangelismo' | 'Oracion' | 'Otro' ;
export type CargoMinisterial = 'Pastor' | 'Pastor Asociado' | 'Diacono' | 'Anciano' | 'Líder de Ministerio'| 'Misionero'| 'Maestro ';
export type EstadoMinisterio = 'Activo' | 'Inactivo' | 'Suspendido';

/**
 * Tipos para eventos
 */
export type TipoEvento = 'Culto' | 'Reunión' | 'Conferencia' | 'Evento Social' | 'Estudio Bíblico' | 'Oración';
export type EstadoEvento = 'Programado' | 'En Curso' | 'Finalizado' | 'Cancelado';

/**
 * Tipos para visitantes
 */
export type OrigenVisitante = 'Referido' | 'Directo' | 'Evento' | 'Web' | 'Redes Sociales';
export type NivelInteres = 'Alto' | 'Medio' | 'Bajo';
export type TipoSeguimiento = 'Llamada' | 'Visita' | 'Email' | 'WhatsApp';

/**
 * Tipos para membresías
 */
export type TipoMembresia = 'Básica' | 'Activa' | 'Líder' | 'Ministerial';
export type EstadoMembresia = 'Activa' | 'Inactiva' | 'Suspendida' | 'Transferida';

/**
 * Tipos para informes
 */
export type TipoInforme = 'Miembros' | 'Visitantes' | 'Eventos' | 'Ministerios' | 'Financiero' | 'Estadístico';
export type FormatoInforme = 'PDF' | 'Excel' | 'CSV' | 'JSON';
export type PeriodoInforme = 'Semanal' | 'Mensual' | 'Trimestral' | 'Anual' | 'Personalizado';

// ==========================================
// TIPOS PARA CONFIGURACIÓN IGLESIA
// ==========================================

/**
 * Configuración específica de la iglesia
 */
export interface IglesiaConfig {
    nombre: string;
    direccion: string;
    telefono: string;
    email: string;
    pastor: string;
    website?: string;
    redesSociales?: Record<string, string>;
}

/**
 * Configuración de eventos
 */
export interface EventoConfig {
    tiposPermitidos: TipoEvento[];
    horariosDisponibles: string[];
    duracionMaximaHoras: number;
    requiereAprobacion: boolean;
    notificacionAutomatica: boolean;
}

/**
 * Configuración de ministerios
 */
export interface MinisterioConfig {
    areasDisponibles: AreaMinisterial[];
    cargosPermitidos: CargoMinisterial[];
    requiereFormacion: boolean;
    evaluacionPeriodica: boolean;
}

/**
 * Configuración de seguimiento
 */
export interface SeguimientoConfig {
    diasParaSeguimiento: number;
    tiposSeguimiento: TipoSeguimiento[];
    recordatoriosAutomaticos: boolean;
    escalamiento: boolean;
}

// ==========================================
// TIPOS PARA AUDITORÍA Y LOGGING
// ==========================================

/**
 * Entrada de auditoría
 */
export interface AuditEntry {
    id: string;
    timestamp: Date;
    userId?: string;
    action: string;
    entityType: string;
    entityId: string;
    oldValues?: Record<string, any>;
    newValues?: Record<string, any>;
    metadata?: Record<string, any>;
}

