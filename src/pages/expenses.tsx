// import { NaviBar } from "../components/navibar";
// import userExample from "../../userData";
// import { debtService } from "../api/apiService";


// export default function Expenses() {

    
//     return (
//         <div className="w-full min-h-screen flex flex-col items-center justify-between pb-10">
//             <div className="">
//                 <p>logo</p>
//             </div>

//             <div className="w-full h-full grid grid-cols-4 grid-rows-2  gap-6 p-4">

//                 {userExample.debts.map((item, index) => (
//                 item.isPaid === false ? (
//                        <div key={index} className="flex justify-center items-start">

//                         <div className="w-56 p-4 flex flex-col items-center justify-center bg-white shadow-zinc-700 shadow-md    rounded-2xl text-center">
//                             <div className="text-xl font-bold">{item.name}</div>
//                             <div className="text-1xl font-bold mt-2">R$ {"R$" + item.costs}</div>
//                             <div className="text-xs text-gray-600 mt-1">{item.description}</div>

//                             <div className="text-xs text-gray-500 mt-2">Criado em: {item.cratedAt}</div>
//                             <div className="text-xs text-gray-500">Vencimento: {item.expire}</div>
//                             <div className="w-full flex flex-row items-center justify-center gap-2">
//                                 <button name="pay" onClick={(e) => {
//                                     debtService.update(item.id, { ...item, isPaid: true });
//                                 }} className="w-24 mt-4 h-10  text-sm  rounded-md bg-green-500 font-bold text-black shadow-xl cursor-pointer hover:bg-green-600 transition duration-700 ease-in-out hover:scale-115">Pagar</button>

//                                 <button name="edit" onClick={(e) => {

//                                 }} className="w-12 mt-4 h-10 text-sm   rounded-md bg-orange-400 font-bold text-black shadow-xl cursor-pointer hover:bg-orange-500 transition duration-700 ease-in-out hover:scale-115">editar</button>

//                                 <button name="delete" onClick={(e) => {
//                                     debtService.delete(item.id);
//                                 }} className="w-12 mt-4 h-10  text-sm  rounded-md bg-red-500 font-bold text-black shadow-xl cursor-pointer hover:bg-red-600 transition duration-700 ease-in-out hover:scale-115">excluir</button>
//                             </div>
//                         </div>
//                     </div>
//                 ) : (
//                             <div key={index} className="flex justify-center items-start">

//                                 <div className="w-56 p-4 flex flex-col items-center justify-center bg-white shadow-zinc-700 shadow-md    rounded-2xl text-center">
//                                     <div className="text-xl font-bold">{item.name}</div>
//                                     <div className="text-1xl font-bold mt-2">R$ {"R$" + item.costs}</div>
//                                     <div className="text-xs text-gray-600 mt-1">{item.description}</div>

//                                     <div className="text-xs text-gray-500 mt-2">Criado em: {item.cratedAt}</div>
//                                     <div className="text-xs text-gray-500">Vencimento: {item.expire}</div>
//                                     <div className="w-full h-10 flex flex-row items-center justify-center gap-2">
//                                        <div className=" w-[90%] flex flex-row items-center justify-center  mt-4 h-full  text-sm  rounded-md bg-blue-400 font-bold text-black shadow-xl cursor-pointer hover:bg-green-600 transition duration-700 ease-in-out hover:scale-115">
//                                             <p className=" text-center">Pago</p>
//                                        </div>
//                                     </div>
//                                 </div>
//                             </div>
//                 )
                    
//                 ))}
//             </div>

//             <NaviBar />
//         </div>
//     )
// }



import React, { useState, useEffect } from 'react';
import { NaviBar } from "../components/navibar";
import { debtService } from "../api/apiService";
import type { Debt } from '../types/types';
import { EditDebtModal } from '../components/EditDebtModal';

export default function Expenses() {

    // --- Lógica de estado (sem alteração) ---
    const [debts, setDebts] = useState<Debt[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDebt, setSelectedDebt] = useState<Debt | null>(null);

    // Busca os dados da API (sem alteração)
    useEffect(() => {
        const fetchDebts = async () => {
            try {
                setLoading(true);
                const allDebts = await debtService.getAll();
                setDebts(allDebts);
            } catch (err) {
                setError("Falha ao carregar dívidas.");
            } finally {
                setLoading(false);
            }
        };
        fetchDebts();
    }, []);

    // --- Handlers para os botões ---

    const handleOpenEdit = (debt: Debt) => {
        setSelectedDebt(debt);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedDebt(null);
    };

    const handleSaveEdit = (updatedDebt: Debt) => {
        setDebts(currentDebts =>
            currentDebts.map(d => d.id === updatedDebt.id ? updatedDebt : d)
        );
        handleCloseModal();
        alert("Dívida atualizada!");
    };

    // Pagar a dívida (sem alteração)
    const handlePay = async (debt: Debt) => {
        try {
            const updatedDebt = await debtService.update(debt.id, { ...debt, isPaid: true });
            setDebts(currentDebts =>
                currentDebts.map(d => d.id === updatedDebt.id ? updatedDebt : d)
            );
        } catch (err) {
            alert("Erro ao tentar pagar a dívida.");
        }
    };

    // --- NOVA FUNÇÃO ---
    // Desmarcar a dívida (isPaid: false)
    const handleUnpay = async (debt: Debt) => {
        try {
            // Chama a API, mas agora define isPaid como false
            const updatedDebt = await debtService.update(debt.id, { ...debt, isPaid: false });

            // Atualiza o estado local. O React vai mover o card de "Pagas" para "Pendentes"
            setDebts(currentDebts =>
                currentDebts.map(d => d.id === updatedDebt.id ? updatedDebt : d)
            );
        } catch (err) {
            alert("Erro ao tentar desmarcar a dívida.");
        }
    };
    // --- FIM DA NOVA FUNÇÃO ---

    // Excluir a dívida (sem alteração)
    const handleDelete = async (id: number) => {
        if (!window.confirm("Tem certeza que quer excluir esta dívida?")) return;
        try {
            await debtService.delete(id);
            setDebts(currentDebts => currentDebts.filter(d => d.id !== id));
        } catch (err) {
            alert("Erro ao excluir a dívida.");
        }
    };

    // --- Feedback de UI (sem alteração) ---
    if (loading) return <div className="w-full h-screen flex items-center justify-center">Carregando...</div>;
    if (error) return <div className="w-full h-screen flex items-center justify-center">{error}</div>;

    const pendingDebts = debts.filter(d => !d.isPaid);
    const paidDebts = debts.filter(d => d.isPaid);

    // --- JSX com sua estilização ---
    return (
        <div className="w-full min-h-screen flex flex-col items-center justify-between pb-10">
            <div className="">
                <p>logo</p>
            </div>

            <div className="w-full h-full p-4">

                {/* Seção de Pendentes (sem alteração) */}
                <h2 className="text-2xl font-bold ml-4 mb-4">Pendentes</h2>
                <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {pendingDebts.map(item => (
                        <div key={item.id} className="flex justify-center items-start">
                            <div className="w-56 p-4 flex flex-col items-center justify-center bg-white shadow-zinc-700 shadow-md rounded-2xl text-center">
                                <div className="text-xl font-bold">{item.name}</div>
                                <div className="text-1xl font-bold mt-2">{"R$ " + item.costs.toFixed(2)}</div>
                                <div className="text-xs text-gray-600 mt-1">{item.description}</div>
                                <div className="text-xs text-gray-500 mt-2">Criado em: {item.cratedAt}</div>
                                <div className="text-xs text-gray-500">Vencimento: {item.expire}</div>

                                <div className="w-full flex flex-row items-center justify-center gap-2">
                                    <button
                                        name="pay"
                                        onClick={() => handlePay(item)}
                                        className="w-24 mt-4 h-10 text-sm rounded-md bg-green-500 font-bold text-black shadow-xl cursor-pointer hover:bg-green-600 transition duration-700 ease-in-out hover:scale-115">
                                        Pagar
                                    </button>
                                    <button
                                        name="edit"
                                        onClick={() => handleOpenEdit(item)}
                                        className="w-12 mt-4 h-10 text-sm rounded-md bg-orange-400 font-bold text-black shadow-xl cursor-pointer hover:bg-orange-500 transition duration-700 ease-in-out hover:scale-115">
                                        Editar
                                    </button>
                                    <button
                                        name="delete"
                                        onClick={() => handleDelete(item.id)}
                                        className="w-12 mt-4 h-10 text-sm rounded-md bg-red-500 font-bold text-black shadow-xl cursor-pointer hover:bg-red-600 transition duration-700 ease-in-out hover:scale-115">
                                        Excluir
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Seção de Pagos (COM ALTERAÇÃO) */}
                <h2 className="text-2xl font-bold ml-4 mt-10 mb-4">Pagas</h2>
                <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {paidDebts.map(item => (
                        <div key={item.id} className="flex justify-center items-start">
                            {/* O card de item pago agora é cinza para diferenciar */}
                            <div className="w-56 p-4 flex flex-col items-center justify-center bg-gray-100 shadow-zinc-700 shadow-md rounded-2xl text-center opacity-80">
                                <div className="text-xl font-bold">{item.name}</div>
                                <div className="text-1xl font-bold mt-2">{"R$ " + item.costs.toFixed(2)}</div>
                                <div className="text-xs text-gray-600 mt-1">{item.description}</div>
                                <div className="text-xs text-gray-500 mt-2">Criado em: {item.cratedAt}</div>
                                <div className="text-xs text-gray-500">Vencimento: {item.expire}</div>

                                {/* --- MUDANÇA AQUI --- */}
                                {/* O "badge" estático foi trocado por um botão "Desmarcar" */}
                                <div className="w-full h-10 flex flex-row items-center justify-center gap-2">
                                    <button
                                        onClick={() => handleUnpay(item)}
                                        className=" w-[90%] flex flex-row items-center justify-center mt-4 h-full text-sm rounded-md bg-blue-400 font-bold text-black shadow-xl cursor-pointer hover:bg-blue-500 transition duration-700 ease-in-out hover:scale-115">
                                        <p className=" text-center">Desmarcar</p>
                                    </button>
                                </div>
                                {/* --- FIM DA MUDANÇA --- */}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <NaviBar />

            {/* O Modal (sem alteração) */}
            {isModalOpen && selectedDebt && (
                <EditDebtModal
                    debt={selectedDebt}
                    onClose={handleCloseModal}
                    onSave={handleSaveEdit}
                />
            )}
        </div>
    );
}