// Tipo para as Dívidas
export interface Debt {
    id: number;
    name: string;
    costs: number;
    description: string;
    cratedAt: string;
    expire: string;
    isPaid: boolean;
    
}

// Tipo para as Metas
export interface Goal {
    id: number;
    name: string;
    description: string;
    cratedAt: string;
    goalDate: string;
    currentValue?: number;
    costs: number;
}

// Tipo para o Usuário
export interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    password?: string;
    accountBalance: number;
    debts: Debt[];
    goals: Record<string, Goal>;
}