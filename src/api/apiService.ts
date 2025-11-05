// src/api/apiService.ts
import { getNextId } from './mockDB';
import type { Debt, Goal, User } from '../types/types';

// Interface (Contrato) - Não muda
export interface IApiService<T extends { id: any }> {
  getAll(): Promise<T[]>;
  getById(id: number | string): Promise<T>;
  create(item: Omit<T, 'id'>): Promise<T>;
  update(id: number | string, item: T): Promise<T>;
  delete(id: number | string): Promise<void>;
}

// --- NOVO MockApiService ---
class MockApiService<T extends { id: any }> implements IApiService<T> {
  
  private storageKey: string; // Ex: 'db_debts'
  private delay: number;

  constructor(storageKey: string, delay: number = 300) {
    this.storageKey = storageKey;
    this.delay = delay;
  }

  // --- Funções Auxiliares para ler/escrever no localStorage ---
  private readStorage(): T[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  private writeStorage(data: T[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }
  
  // Simula a espera
  private simulateNetwork(data: any): Promise<any> {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(data);
      }, this.delay);
    });
  }

  // --- Métodos CRUD atualizados ---

  async getAll(): Promise<T[]> {
    const data = this.readStorage();
    console.log(`[MOCK API] GET ALL (${this.storageKey}):`, data);
    return this.simulateNetwork([...data]); // Retorna cópia
  }

  async getById(id: number | string): Promise<T> {
    const data = this.readStorage();
    const item = data.find(i => i.id == id);
    if (!item) throw new Error("Item não encontrado");
    
    console.log(`[MOCK API] GET BY ID ${id} (${this.storageKey}):`, item);
    return this.simulateNetwork({ ...item }); // Retorna cópia
  }

  async create(item: Omit<T, 'id'>): Promise<T> {
    const data = this.readStorage();
    const newItem = {
      ...item,
      id: getNextId(data)
    } as T;
    
    const newData = [...data, newItem];
    this.writeStorage(newData); // Salva no localStorage
    
    console.log(`[MOCK API] CREATE (${this.storageKey}):`, newItem);
    return this.simulateNetwork({ ...newItem });
  }

  async update(id: number | string, item: T): Promise<T> {
    let data = this.readStorage();
    const index = data.findIndex(i => i.id == id);
    if (index === -1) throw new Error("Item não encontrado para atualizar");
    
    data[index] = { ...data[index], ...item };
    this.writeStorage(data); // Salva no localStorage
    
    console.log(`[MOCK API] UPDATE ${id} (${this.storageKey}):`, data[index]);
    return this.simulateNetwork({ ...data[index] });
  }

  async delete(id: number | string): Promise<void> {
    let data = this.readStorage();
    const newData = data.filter(i => i.id != id);
    
    if (data.length === newData.length) {
      throw new Error("Item não encontrado para deletar");
    }
    
    this.writeStorage(newData); // Salva no localStorage
    console.log(`[MOCK API] DELETE ${id} (${this.storageKey})`);
    return this.simulateNetwork(undefined);
  }
}

// --- EXPORTAÇÕES ATUALIZADAS ---
// Agora passamos a CHAVE do localStorage, e não o array da 'db'
export const debtService = new MockApiService<Debt>('db_debts');
export const goalService = new MockApiService<Goal>('db_goals');
export const userService = new MockApiService<User>('db_users');