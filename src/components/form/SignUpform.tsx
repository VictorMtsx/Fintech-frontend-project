import Button from './button'
import FormField from './sectionFields'

// function SignUpForm(e) {
//     e.preventDefault()
//     const password = document.querySelector('.passwords')
//     const passwordSecond = document.querySelector('.passwords')
//     // if (password.value !== passwordSecond.value) {
//     //     alert('As senhas devem ser iguais')
//     // }
// }

export function SignForm() {

    return (
        <form className="w-1/3 h-1/2 flex flex-col items-center justify-around bg-white shadow-zinc-700 shadow-md rounded-2xl ">
            <FormField labelText="Name" htmlFor="name" placeholder="Enter your name" />
            <FormField labelText="Email" htmlFor="email" type='email' placeholder="Enter your better email" />
            <FormField labelText="Password"  className='passwords' htmlFor="password" type='password' placeholder="Enter your password" />
            <FormField labelText="Password  " className='passwords' htmlFor="passwordSecond" type="password" placeholder="Repeat your password" />
            <Button  label="Inscrever-se" type='submit'/>
            <p className="flex justify-center  gap-2">
                já possui uma conta?<a className="text-blue-600 hover:text-blue-800 hover:underline hover:cursor-pointer hover:scale-110 transition duration-700 ease-in-out" href="./login">Clique aqui</a>
            </p>
        </form>
    )
}