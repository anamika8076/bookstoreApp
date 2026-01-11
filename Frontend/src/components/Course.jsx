import React from 'react'
import list from "/Users/anamikaverma/Bookstore/Frontend/public/list.json"
import Cards from './Cards'
import { Link } from 'react-router-dom'
function Course() {
    return (<>
        <div className='max-w-screen-2xl container mx-auto md:px-20 px-4'>
            <div className='mt-28 items-center  justify-center text-center '>
                <h1 className='text-2xl font-semibold md:text-4xl '> we're delighted to have you{" "}
                    <span className='text-pink-500'>
                        here!

                    </span>
                </h1>
                <p className='mt-12'>
                    Enhance your learning experience with high-quality courses designed for readers who want more. Our courses offer structured learning, expert guidance, and flexible access to support your personal and professional growth.
                </p>
                <Link to="/">
                    <button className='mt-6 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300'>
                    back   
                </button>
                </Link>
            </div>
            <div className='mt-12 grid grid-cols-1 md:grid-cols-4'>
            {
                list.map((item)=>(
                    <Cards key={item.id} item={item}/>
                ))
            }

            </div>
        </div>
    </>

    )
}

export default Course