import React from 'react'
import { useForm } from "react-hook-form"
import { Link } from 'react-router-dom'

function Login() {
    const {
        register,
        handleSubmit,

        formState: { errors },
    } = useForm()
    const onSubmit = (data) => console.log(data)





    return (
        <div>{/* You can open the modal using document.getElementById('ID').showModal() method */}

            <dialog id="my_modal_3" className="modal">
                <div className="modal-box">
                    <form onSubmit={handleSubmit(onSubmit)} method="dialog">
                        {/* if there is a button in form, it will close the modal */}
                        <Link to="/" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</Link>
                         
                    
                    <h3 className="font-bold text-lg">Login</h3>
                    <div className='mt-4 space-y-2'>
                        <span >Email</span>
                        <br />
                        <input
                            type="email"
                            placeholder='enter your email'
                            className='w-80 px-3 py-1 border rounded-md outline-none'
                            {...register("email", { required: true })}

                        />
                        <br/>
                        {errors.email && <span className='text-sm text-red-500'>This field is required</span>}
                    </div>
                    <div className='mt-4 space-y-2'>
                        <span   >password</span>
                        <br />
                        <input
                            type="text"
                            placeholder='enter your password'
                            className='w-80 px-3 py-1 border rounded-md outline-none'
                            {...register("password", { required: true })}

                        /> <br/>{errors.password && <span className='text-sm text-red-500'>This field is required</span>}
                    </div>
                    <div className='flex justify-around mt-4'>
                        <button className='bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200'>
                            login 
                        </button>
                        <div>
                            not registered? <a href='/signup' className='text-pink-500 underline'>Signup</a>
                        </div>
                    </div>
                    </form>

                </div>
            </dialog></div>
    )
}

export default Login