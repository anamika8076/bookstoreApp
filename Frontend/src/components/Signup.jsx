import React from 'react'
import { useForm } from "react-hook-form"
import Login from './Login'

function Signup() {
     const {
            register,
            handleSubmit,
    
            formState: { errors },
        } = useForm()
        const onSubmit = (data) => console.log(data)
  return (
    
        <div className='flex h-screen items-center justify-center '>{/* You can open the modal using document.getElementById('ID').showModal() method */}

<div id="" className='border-[2px] shadow-md p-5 rounded-lg'>
  <div >
    <form  onSubmit={handleSubmit(onSubmit)} method="dialog" method="dialog">
      {/* if there is a button in form, it will close the modal */}
      <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
    
    <h3 className="font-bold text-lg">Signup</h3>
    <div className='mt-4 space-y-2'>
        <span>Name</span>
        <br/>
        <input
            type="text"
            placeholder='enter your name'
            className='w-80 px-3 py-1 border rounded-md outline-none'
             {...register("name", { required: true })}

        />
         <br/>
                        {errors.name && <span className='text-sm text-red-500'>This field is required</span>}
                    </div>
    <div className='mt-4 space-y-2'>
        <span>Email</span>
        <br/>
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
        <span>password</span>
        <br/>
        <input
            type="text"
            placeholder='enter your password'
            className='w-80 px-3 py-1 border rounded-md outline-none'
             {...register("password", { required: true })}

        />
         <br/>
                        {errors.password && <span className='text-sm text-red-500'>This field is required</span>}
                    </div>
    <div className='flex justify-around mt-4'>
        <button className='bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200'>
            Signup
        </button>
        <div>
            Have account?{" "} 
            <button  
            className='text-pink-500 underline cursor-pointer'
            onClick={()=>document.getElementById("my_modal_3").showModal()}>
            Login
            </button>{" "}
            <Login/>
            
        </div>
    </div>
    </form>
    
  </div>
</div></div>
    
  )
}

export default Signup