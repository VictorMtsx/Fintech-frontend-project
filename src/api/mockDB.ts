// src/api/mockDb.ts
import type { Debt, Goal, User } from '../types/types';
import userExample from '../../userData'; // O arquivo que você forneceu

// SEUS DADOS INICIAIS
const initialDebts: Debt[] = [...userExample.debts];
const initialGoals: Goal[] = Object.values(userExample.goals);
const initialUsers: User[] = [userExample];

// FUNÇÃO DE "SEMEAR" (Seeding)
// Isso garante que o localStorage seja populado apenas uma vez.
export const seedLocalStorage = () => {
    if (!localStorage.getItem('db_debts')) {
        console.log("LOG: Semeando localStorage com dívidas iniciais...");
        localStorage.setItem('db_debts', JSON.stringify(initialDebts));
    }
    if (!localStorage.getItem('db_goals')) {
        console.log("LOG: Semeando localStorage com metas iniciais...");
        localStorage.setItem('db_goals', JSON.stringify(initialGoals));
    }
    if (!localStorage.getItem('db_users')) {
        console.log("LOG: Semeando localStorage com usuários iniciais...");
        localStorage.setItem('db_users', JSON.stringify(initialUsers));
    }
};

// Pequeno utilitário para gerar ID (continua igual)
export const getNextId = (table: any[]) => {
  const maxId = Math.max(...table.map(item => item.id), 0);
  return maxId + 1;
};

// NÃO VAMOS MAIS EXPORTAR O 'db' DIRETAMENTE
// export const db = { ... } // <-- APAGUE ISSO