interface ButtonProps {
    label: string;
    className?: string;
    link?: string
    type?: "button" |"submit" | "reset" | undefined;
    onClick?: () => {};
}

const ButtonClassNamePattern = "w-32 h-10 rounded-md bg-blue-800 font-bold text-black shadow-xl cursor-pointer hover:bg-blue-600 transition duration-700 ease-in-out hover:scale-115";

const Button = ({ label, className, link, type, onClick }: ButtonProps) => {
    return (
        <button onClick={onClick} type={type} className={ButtonClassNamePattern + " " + className + " "}>
            
            <a href={link}>{label}</a>
        </button>
    )
}

export default Button