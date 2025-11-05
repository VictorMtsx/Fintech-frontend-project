import React, { useState } from 'react';
import { useFormData } from '../functions/useFormData'; 
import { debtService } from '../api/apiService';
import type { Debt } from '../types/types';
import FormField from './form/sectionFields';
import Button from './form/button';

interface EditDebtModalProps {
    debt: Debt; 
    onClose: () => void;
    onSave: (updatedDebt: Debt) => void;
}

export const EditDebtModal: React.FC<EditDebtModalProps> = ({ debt, onClose, onSave }) => {

    const { formData, handleChange } = useFormData(debt);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const dataToSave: Debt = {
                ...formData,
                costs: Number(formData.costs),
                id: debt.id, 
                name: debt.name,
                description: debt.description, 
                cratedAt: debt.cratedAt,
                isPaid: debt.isPaid,
                expire: debt.expire
            };

            const updatedDebt = await debtService.update(debt.id, dataToSave);

            // 4. Avisa o componente "Pai" (Expenses) sobre a mudança
            onSave(updatedDebt);

        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={onClose} // Fecha ao clicar fora
        >
            <form
                className="w-1/3 bg-zinc-200 p-8 rounded-2xl shadow-xl flex flex-col gap-6"
                onSubmit={handleSubmit}
                onClick={e => e.stopPropagation()}
            >
                <h2 className="text-2xl font-bold text-center">Editar Dívida</h2>

                <FormField
                    labelText="Nome"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <FormField
                    labelText="Valor"
                    name="costs"
                    type="number"
                    value={formData.costs}
                    onChange={handleChange}
                />

                <FormField
                    labelText="Descrição"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                />

                <FormField
                    labelText="Vencimento"
                    name="expire"
                    type="date"
                    value={formData.expire}
                    onChange={handleChange}
                />

                <div className="flex justify-end gap-4 mt-4">
                    <Button
                        label="Cancelar"
                        type="button"
                        onClick={onClose}
                        className="bg-gray-500 hover:bg-gray-600" // (adicionar/ajustar classes)
                    />
                    <Button
                        label={loading ? "Salvando..." : "Salvar"}
                        type="submit"
                        disabled={loading}
                    />
                </div>
                {error && <p className="text-red-500 text-center">{error}</p>}
            </form>
        </div>
    );
};