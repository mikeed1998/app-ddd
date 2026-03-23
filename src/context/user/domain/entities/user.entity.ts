import { Entity } from '../../../../shared/domain/entity';
import { Email } from '../value-objects/email.vo';
import { Password } from '../value-objects/password.vo';


interface UserProps {
  email: Email;
  password: Password;
  name?: string;
  createdAt: Date;
  updatedAt: Date;
}

export class User extends Entity<UserProps> {
  private constructor(props: UserProps, id?: string) {
    super(props, id);
  }

  static create(props: {
    email: string;
    password: string;
    name?: string;
  }): User {
    const now = new Date();
    return new User({
      email: Email.create(props.email),
      password: Password.create(props.password),
      name: props.name,
      createdAt: now,
      updatedAt: now,
    });
  }

  // Para reconstruir usuarios existentes (desde la base de datos)
  static reconstruct(props: {
    id: string;
    email: string;
    password: string;
    name?: string | null;
    createdAt: Date;
    updatedAt: Date;
  }): User {
    return new User(
      {
        email: Email.create(props.email),
        password: Password.createFromHash(props.password),
        name: props.name || undefined,
        createdAt: props.createdAt,
        updatedAt: props.updatedAt,
      },
      props.id
    );
  }

  // Getters públicos
  get id(): string {
    return this._id;
  }

  get email(): string {
    return this.props.email.getValue();
  }

  get password(): Password {
    return this.props.password;
  }

  get name(): string | undefined {
    return this.props.name;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  // Método para obtener props (solo para mappers)
  getProps(): UserProps {
    return { ...this.props };
  }

  // Métodos de negocio
  updateName(name: string): void {
    this.props.name = name;
    this.props.updatedAt = new Date();
  }

  async updatePassword(newPassword: string): Promise<void> {
    this.props.password = Password.create(newPassword);
    this.props.updatedAt = new Date();
  }
}