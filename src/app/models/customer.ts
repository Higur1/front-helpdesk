export interface Customer {
    id?: any;
    name: string;
    password?: string;
    cpf: string;
    email: string;
    department?: string;
    phone?: string;
    workplace?: string;
    profiles: string[];
    active?: boolean;
    createdAt?: any;
}
