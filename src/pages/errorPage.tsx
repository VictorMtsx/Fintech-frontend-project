import { useRouteError } from "react-router-dom";
import Button from "../components/form/button";


export function ErrorBoundary() {
    const error: any = useRouteError();
    return (
    <div className="w-screen h-screen flex flex-col items-center justify-around">
        <div className="flex flex-col items-center gap-4">
            <h1 className=" text-7xl  font-bold">Ooops!</h1>
            <p className=" text-md font-semibold">parece que algo deu errado!</p>
        </div>

        <div className="">
            <img src="./Group.png" alt="imagem de erro 404" />
        </div>

        <div className="">
            <Button label="Voltar" link="/bills" />
        </div>

        {error.message}
    </div>
    )
}
