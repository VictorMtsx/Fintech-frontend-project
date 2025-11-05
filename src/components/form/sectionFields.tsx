
interface FormFieldProps {
    labelText?: string;
    htmlFor?: string;
    placeholder?: string;
    type?: string;
    className?: string;
    name?: string;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    value?: string
}

const formFieldClassNamePattern = "w-[80%] px-2 h-10 border border-zinc-400 rounded-md bg-zinc-200 font-bold text-black shadow-xl cursor-pointer ";

export default function FormField({ className, labelText, htmlFor, placeholder, type = "text", name , onChange}: FormFieldProps) {
    return (
        <section className="w-full flex justify-between px-4 items-center gap-2">
            <label className="text-md font-bold" htmlFor={htmlFor}>{labelText}</label>

            <input
                id={htmlFor}
                type={type}
                placeholder={placeholder}
                className={`${formFieldClassNamePattern} ${className}`}
                name={name}
                onChange={onChange}
            />
        </section>
    );
}   