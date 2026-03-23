import { ValueObject } from '../../../../shared/domain/value-object';

interface EmailProps {
  value: string;
}

export class Email extends ValueObject {
  private readonly value: string;

  private constructor(props: EmailProps) {
    super();
    this.value = props.value;
  }

  static create(email: string): Email {
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email format');
    }
    return new Email({ value: email });
  }

  getValue(): string {
    return this.value;
  }

  equals(vo: Email): boolean {
    return this.value === vo.value;
  }
}