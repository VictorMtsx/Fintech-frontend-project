import FormField from "../components/form/sectionFields";
import userExample from "../../userData";
import { NaviBar } from "../components/navibar";
import Button from "../components/form/button";
import { useFormData } from "../functions/useFormData";
import { userService } from '../api/apiService';
import type { User } from "../types/types";
import { useState } from "react";

export default function ProfilePage() {

    const [user, setUser] = useState<User>(userExample);

    const initialState = {
        username: user.username,
        email: user.email,
        password: ""
    };

    const { formData, handleChange, setFormData } = useFormData(initialState);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const updatedUserData = {
                ...user,
                username: formData.username,
                email: formData.email,
                ...(formData.password && { password: formData.password })
            };

            const updatedUser = await userService.update(user.id, updatedUserData);

            alert(`Usuário "${updatedUser.name}" atualizado com sucesso!`);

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

                <div className="w-full flex flex-row items-center gap-4">
                    <FormField
                        labelText="Username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder={user.username}
                    />
                </div>

                <div className="w-full flex-row items-center">
                    <FormField
                        labelText="Email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={user.email}
                    />
                </div>

                <div className="w-full flex flex-row items-center">
                    <FormField
                        labelText="Password"
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder={"Nova senha"}
                    />
                </div>

                <Button
                    label={loading ? "Salvando..." : "Salvar"}
                    type="submit"
                />

                {error && <p className="text-red-500 text-center">{error}</p>}
            </div>

            <NaviBar />
        </form>
    );
}