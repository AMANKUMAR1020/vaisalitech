import { useFormStatus } from 'react-dom';
import NavBar from '../NavBar'
import { useState } from 'react';

export default function Login(){
    const [emailPhone, setEmailPhone] = useState('')
    const [password, setPassword] = useState('')
    
    //const { pending, data, method, action } = useFormStatus();
    const status = useFormStatus();
    function handleSubmit(e){
        e.preventdefault();

    }

    return(<>
        <NavBar/>
        <div className="p-5 h-auto w-screen flex justify-center items-center flex-col">
        <div className="my-10 text-center text-2xl font-semibold p-5 flex flox-row">Welcome Back! Ready for a Fresh Start?</div>
            <form onSubmit={handleSubmit} className="grid grid-cols-1">
                <label className="size-7 flex w-auto" htmlFor='emailPhone'><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6"><path strokeLinecap="round" strokeLinejoin="round" d="M22 10.5h-6m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM4 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 10.374 21c-2.331 0-4.512-.645-6.374-1.766Z" /></svg>
                    E-Mail / Phone No.
                </label>
                <input 
                    type="text"
                    placeholder=""
                    className="p-1 m-1 text-lg bg-transparent border-b-1 outline-none ring-0 focus:border-slate-500 focus:border-b-2"
                    name="emailPhone"
                    value={emailPhone}
                    onChange={(e)=>{setEmailPhone(e.target.value)}}
                />

                <label className="py-3 size-7 flex w-auto" htmlFor='password'><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" /></svg>
                    Password
                </label>
                <input 
                    type="password"
                    placeholder=""
                    className="p-1 m-1 text-lg bg-transparent border-b-1 outline-none ring-0 focus:border-slate-500  focus:border-b-2" 
                    name="Password"
                    value={password}
                    onChange={(e)=>{setPassword(e.target.value)}}
                />
            </form>

            <button className="mt-10 p-2 mx-6 bg-slate-400 text-slate-100 rounded-lg h-auto w-35 border border-none hover:cursor-pointer">Login</button>       
            <button className="my-2 text-slate-400 xs">forgot password</button>
            <div className="p-10 text-xs font-bold">OR</div>
            <div className="gap-x-14 flex justify-center flex-col sm:flex-row">
                <button className="p-1 m-1 h-10 w-50 border-2 border-slate-400 shadow-2xl">Log in with google</button>
                <button className="p-1 m-1 h-10 w-50 border-2 border-slate-400 shadow-2xl">Log in with Apple</button>
            </div>

            <div className="py-10 text-sm font-light">Don't have account <strong className='font-bold'>Sign up</strong></div>

        </div>

    </>)
}