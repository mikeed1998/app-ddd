import { ValueObject } from '../../../../shared/domain/value-object';
import bcrypt from 'bcryptjs';


interface PasswordProps {
  value: string;
  hashed?: boolean;
}

export class Password extends ValueObject {
  private readonly value: string;
  private readonly hashed: boolean;

  private constructor(props: PasswordProps) {
    super();
    this.value = props.value;
    this.hashed = props.hashed || false;
  }

  static create(password: string, hashed: boolean = false): Password {
    if (!hashed && password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }
    return new Password({ value: password, hashed });
  }

  static createFromHash(hash: string): Password {
    return new Password({ value: hash, hashed: true });
  }

  async comparePassword(plainTextPassword: string): Promise<boolean> {
    if (!this.hashed) {
      return this.value === plainTextPassword;
    }
    return bcrypt.compare(plainTextPassword, this.value);
  }

  async getHashedValue(): Promise<string> {
    if (this.hashed) {
      return this.value;
    }
    return bcrypt.hash(this.value, 10);
  }

  getValue(): string {
    return this.value;
  }

  isHashed(): boolean {
    return this.hashed;
  }

  equals(vo: Password): boolean {
    return this.value === vo.value;
  }
}