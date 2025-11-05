import Button from "../components/form/button";

export default function Home() {
    return (
        <main className="flex flex-col items-center justify-center h-screen">
            <div className="w-1/3 h-full flex flex-col items-center justify-around ">
                <div className=" flex flex-col items-center gap-4">
                    <img src="./mtsx-logo.png" className="bg-black rounded-full" alt="" />
                    <h1 className="text-2xl font-bold">Seja bem vindo ao FinPlain</h1>
                </div>
                <div className="">
                    <div className="">
                        <Button label="Get Started" link="./login" />
                    </div>
                </div>
            </div>
        </main>
    )
}