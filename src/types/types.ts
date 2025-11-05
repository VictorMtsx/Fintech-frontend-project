// src/types.ts

// Tipo para as Dívidas
export interface Debt {
    id: number;
    name: string;
    costs: number;
    description: string;
    cratedAt: string; // (Atenção: "cratedAt" parece ser um erro de digitação, talvez seja "createdAt"?)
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
    password?: string; // Senha é opcional no frontend
    accountBalance: number;
    debts: Debt[];
    goals: Record<string, Goal>; // Ou Goal[] se for uma lista
}