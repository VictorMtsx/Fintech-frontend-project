import FormField from "../components/form/sectionFields";
import userExample from "../../userData";
import { NaviBar } from "../components/navibar";
import Button from "../components/form/button";
import { useFormData } from "../functions/useFormData"; // <-- 1. IMPORTAR SEU HOOK
import { userService } from '../api/apiService'; // <-- 2. IMPORTAR NOSSO SERVIÇO
import type { User } from "../types/types";
import { useState } from "react";

// const { name, username, email } = userExample;

export default function ProfilePage() {

    const [user, setUser] = useState<User>(userExample);

    const initialState = {
        username: user.username,
        email: user.email,
        password: "" // Campo de nova senha começa vazio
    };

    const { formData, handleChange, setFormData } = useFormData(initialState);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // --- 5. CRIAR A FUNÇÃO DE SUBMIT ---
    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault(); // Impede o recarregamento da página
        setLoading(true);
        setError(null);

        try {
            // Prepara os dados para enviar
            // Pegamos o usuário original e sobrescrevemos com os dados do formulário
            const updatedUserData = {
                ...user,
                username: formData.username,
                email: formData.email,
                // Apenas envia a senha se o usuário digitou uma nova
                ...(formData.password && { password: formData.password })
            };

            // Chama o serviço de API!
            const updatedUser = await userService.update(user.id, updatedUserData);

            // Sucesso!
            alert(`Usuário "${updatedUser.name}" atualizado com sucesso!`);

            // Atualiza nosso "user" local e limpa o campo de senha
            setUser(updatedUser);
            setFormData(prev => ({ ...prev, password: "" }));

        } catch (err) {
            setError((err as Error).message);
            alert("Falha ao atualizar o usuário.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="w-full h-full flex flex-col items-center justify-between pb-10" onSubmit={handleSubmit}>
            <div className="w-1/3 h-4/6 mt-24 flex flex-col items-center justify-center gap-10 p-10 bg-zinc-200 rounded-3xl shadow-xl border-2 border-zinc-300">
                <div className="flex flex-col items-center gap-4">
                    <img src="profile-icon.svg" className="w-20 rounded-full" alt={user.name} />
                    <span className="text-xl font-bold">{user.name}</span>
                </div>

                {/* Os FormFields agora são controlados pelo estado */}
                <div className="w-full flex flex-row items-center gap-4">
                    <FormField
                        labelText="Username"
                        name="username" // <-- ESSENCIAL para o hook
                        value={formData.username} // <-- LIGA o estado ao campo
                        onChange={handleChange} // <-- LIGA a digitação ao hook
                        placeholder={user.username}
                    />
                    
                </div>

                <div className="w-full flex-row items-center">
                    <FormField
                        labelText="Email"
                        name="email" // <-- ESSENCIAL para o hook
                        value={formData.email} // <-- LIGA o estado ao campo
                        onChange={handleChange} // <-- LIGA a digitação ao hook
                        placeholder={user.email}
                    />
                    
                </div>

                <div className="w-full flex-row items-center">
                    <FormField
                        labelText="Password"
                        type="password"
                        name="password" // <-- ESSENCIAL para o hook
                        value={formData.password} // <-- LIGA o estado ao campo
                        onChange={handleChange} // <-- LIGA a digitação ao hook
                        placeholder={"Nova senha"}
                    />
                    
                </div>

                {/* Botão de Salvar agora tem lógica */}
                <Button
                    label={loading ? "Salvando..." : "Salvar"}
                    type="submit" // <-- Importante para o <form>
                />

                {error && <p className="text-red-500 text-center">{error}</p>}
            </div>

            <NaviBar />
        </form>
    );
}

{/* <main className="w-full h-full flex flex-col items-center justify-between pb-10">
    <div className="w-1/3 h-4/6 mt-24 flex flex-col items-center justify-center gap-10 p-10 bg-zinc-200 rounded-3xl shadow-xl border-2 border-zinc-300">
        <div className=" flex flex-col items-center gap-4">
            <img src="./profile-icon.svg" className="w-20 rounded-full" alt="" />
            <p className="text-xl font-bold">{name}</p>
        </div>


        <div className="w-full flex flex-row items-center">
            <FormField labelText="Username" htmlFor="username" placeholder={username} />


            <button className="ml-2 hover:cursor-pointer hover:scale-110 hover:transition duration-700 ease-in-out hover:bg-zinc-400 rounded-full" type="button">
                <img src="./change-pencil.svg" alt="" />
            </button>
        </div>


        <div className="w-full flex flex-row items-center">
            <FormField labelText="Email" htmlFor="email" placeholder={email} />


            <button className="ml-2 hover:cursor-pointer hover:scale-110 hover:transition duration-700 ease-in-out hover:bg-zinc-400 rounded-full" type="button">
                <img src="./change-pencil.svg" alt="" />
            </button>
        </div>


        <div className="w-full flex flex-row items-center">
            <FormField labelText="Password" htmlFor="password" placeholder={"**********"} />


            <button className="ml-2 hover:cursor-pointer hover:scale-110 hover:transition duration-700 ease-in-out hover:bg-zinc-400 rounded-full" type="button">
                <img src="./change-pencil.svg" alt="" />
            </button>
        </div>

        <Button label="Salvar" />
    </div>
    <NaviBar />
</main> */}