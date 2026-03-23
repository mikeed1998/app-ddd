export class DomainException extends Error {
  constructor(
    message: string,
    public readonly code?: string,
    public readonly context?: Record<string, any>
  ) {
    super(message);
    this.name = 'DomainException';
  }
}

export class EntityNotFoundException extends DomainException {
  constructor(entityName: string, id: string) {
    super(`${entityName} with id ${id} not found`, 'ENTITY_NOT_FOUND', { entityName, id });
  }
}

export class ValidationException extends DomainException {
  constructor(message: string, context?: Record<string, any>) {
    super(message, 'VALIDATION_ERROR', context);
  }
}

export class BusinessRuleException extends DomainException {
  constructor(message: string, context?: Record<string, any>) {
    super(message, 'BUSINESS_RULE_VIOLATION', context);
  }
}