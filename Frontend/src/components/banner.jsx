import React from 'react'

import book2 from "/Users/anamikaverma/Bookstore/Frontend/src/assets/book2.webp"

function Banner() {
    return (
        <>
            <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row '>
                <div className='w-full order-2 md:order-1  md:w-1/2 mt-1 md:mt-40 '>
                    <div className="space-y-12">
                        <h1 className="text-4xl font-bold ">Hello,welcome here to lern something <span className="text-pink-500">new everyday!!!</span></h1>
                        <p className="text-xl ">
                            Welcome to your digital bookstore, where stories come alive. Explore a wide collection of books across every genre, discover new authors, and find reads that match your mood. Whether you love fiction, non-fiction, or timeless classics, your next great read is just a tap away.
                        </p>
                        <div>
                          <input className="input validator w-full border border-black" type="email" required placeholder="mail@site.com" />
                        

                        </div>
                       


                    </div>



                    <div>
                        <button className="btn btn-secondary mt-6">get started</button>
                    </div>
                </div>


                <div className=' order-1 w-full md:w-1/2 md:ml-50 md:mt-30'>
                    <img src={book2} className="w-full h-full" alt="" />

                </div>
            </div>
        </>
    )
}

export default Banner