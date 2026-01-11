import React from 'react'

function Cards({item}) {
    console.log(item)
  return (<>
    <div className='mt-5'>
        <div className="card bg-base-100 w-70 shadow-sm hover:scale-105 duration-200 ">
  <figure>
    <img
      src={item.image}
      alt="Shoes" />
  </figure>
  <div className="card-body ">
    <h2 className="card-title">
      {item.name}
      <div className="badge badge-secondary">Free</div>
    </h2>
    <p>{item.description}</p>
    <div className="card-actions  justify-between">
      <div className="badge badge-outline">${item.price}</div>
      <div className="badge badge-outline hover:bg-pink-500 hover:text-white  duration-200">Buy Now!</div>
    </div>
  </div>
</div>
    </div>
  </>
    
  )
}

export default Cards