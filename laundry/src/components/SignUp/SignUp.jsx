import { useFormStatus } from 'react-dom';
import NavBar from '../NavBar'
import { useState } from 'react';

export default function SignUp(){
    const [formData, setHandleFormData] = useState({
        firstName:'',
        lastName:'',
        email:'',
        phone:'',
        password:'',
        address:'',
        confirmPassword:''
    })

    function handleFormData(){
        const {name, value} = e.target
        setHandleFormData({...formData, [name]:value})
    }
    
    //const { pending, data, method, action } = useFormStatus();
    const status = useFormStatus();
    function handleSubmit(e){
        e.preventdefault();

    }

    return(<>
        <NavBar/>
        <div className="p-5 h-auto w-screen flex justify-center items-center flex-col">
        <div className="my-10 text-center text-2xl font-semibold p-5">Sign Up and experience hassle free laundry services ! </div>
            <form onSubmit={handleSubmit} className="columns-1 sm:columns-2 gap-x-30">
                <label className="pt-2 flex w-auto" htmlfor='firstName'>
                    First Name<sup className=' relative top-2 left-1 text-red-500'>*</sup>
                </label>
                <input 
                    type="text"
                    placeholder=""
                    className="m-1 text-lg bg-transparent border-b-1 outline-none ring-0 focus:border-slate-500 focus:border-b-2"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleFormData}
                    required
                />
                <label className="pt-2 flex w-auto" htmlFor='lastName'>
                    Last Name<sup className='relative top-2 left-1 text-red-500'>*</sup>
                </label>
                <input 
                    type="text"
                    placeholder=""
                    className="m-1 text-lg bg-transparent border-b-1 outline-none ring-0 focus:border-slate-500 focus:border-b-2"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleFormData}
                    required
                />
                <label className="pt-2 flex w-auto" htmlFor='email'>
                    E-Mail<sup className='relative top-2 left-1 text-red-500'>*</sup>
                </label>
                <input 
                    type="email"
                    placeholder=""
                    className="m-1 text-lg bg-transparent border-b-1 outline-none ring-0 focus:border-slate-500 focus:border-b-2"
                    name="email"
                    value={formData.email}
                    onChange={handleFormData}
                    required
                />
                <label className="pt-2 flex w-auto" htmlFor='Phone'>
                    Phone No.<sup className='relative top-2 left-1 text-red-500'>*</sup>
                </label>
                <input 
                    type="text"
                    placeholder=""
                    className="m-1 text-lg bg-transparent border-b-1 outline-none ring-0 focus:border-slate-500 focus:border-b-2"
                    name="Phone"
                    value={formData.phone}
                    onChange={handleFormData}
                    required
                />

                <label className="py-3 pt-2 flex w-auto" htmlFor='address'>
                    Address<sup className='relative top-2 left-1 text-red-500'>*</sup>
                </label>
                <input 
                    type="address"
                    placeholder=""
                    className="m-1 text-lg bg-transparent border-b-1 outline-none ring-0 focus:border-slate-500 focus:border-b-2" 
                    name="address"
                    value={formData.address}
                    onChange={handleFormData}
                    required
                />
                <label className="py-3 pt-2 flex w-auto" htmlFor='password'>
                    Password<sup className='relative top-2 left-1 text-red-500'>*</sup>
                </label>
                <input 
                    type="password"
                    placeholder=""
                    className="m-1 text-lg bg-transparent border-b-1 outline-none ring-0 focus:border-slate-500 focus:border-b-2" 
                    name="Password"
                    value={formData.password}
                    onChange={handleFormData}
                    required
                />
                <label className="py-3 pt-2 flex w-auto" htmlFor='conformPassword'>
                    Confirm Password<sup className='relative top-2 left-1 text-red-500'>*</sup>
                </label>
                <input 
                    type="password"
                    placeholder=""
                    className="m-1 text-lg bg-transparent border-b-1 outline-none ring-0 focus:border-slate-500 focus:border-b-2" 
                    name="conformPassword"
                    value={formData.confirmPassword}
                    onChange={handleFormData}
                    required
                />
            </form>

            <button className="mt-10 p-2 mx-6 bg-orange-400 text-slate-100 rounded-lg h-auto w-35 border border-none hover:cursor-pointer">Sign Up</button>       
            <div className="p-10 text-xs font-bold">OR</div>
            <div className="gap-x-14 flex justify-center flex-col sm:flex-row">
                <button className="p-1 m-1 h-10 w-50 border-2 border-slate-400 shadow-2xl">Log in with google</button>
                <button className="p-1 m-1 h-10 w-50 border-2 border-slate-400 shadow-2xl">Log in with Apple</button>
            </div>

            <div className="py-10 text-sm font-light">Don't have account <strong className='font-bold'>Sign up</strong></div>

        </div>

    </>)
}