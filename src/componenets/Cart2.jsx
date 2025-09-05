import React from 'react'
import Incart from './Incart';

function Cart2({ val, setVal, cart, setCart, qnt ,setQnt }) {
  function handle(id){
    let a = val.map((item)=>item._id===id?{...item,isNew:!item.isNew}:item);
    setVal(a);
    // <Incart id ={id}></Incart>
    let b = val.find(item=> item._id===id)
    if(b){
      if(!cart.find(item=> item._id===b._id)){
          setCart([...cart, {...b, quantity: 1} ])
      }
        else{
               setCart(cart.filter(c=> c._id!==id))
        }
    }

  }
  function sub(id){
    setCart((item)=>item._id===id ? {...item, quantity: item.quantity>0?item.quantity-1 : item.quantity}:item)
  }
  function add(id){
     setCart((item)=>item._id===id ? {...item, quantity:item.quantity+1}:item)
  }
  return (
    <div className='bg-gray-900 flex flex-wrap justify-center items-center  gap-10'>
        {val.map((item, index)=>{
           let a = find((i)=> i._id===item._id);
           let quantity= a? a.quantity:0;
            return (
                <div className={`h-auto w-44  bg-black  rounded-2xl shadow-lg m-4 mb-5 transition-all duration-300 hover:scale-105 hover:shadow-xl select-none hover:shadow-gray-500  flex flex-col items-center hover:-translate-y-2 `} key={index}>
                    <img className={`object-cover overflow-hidden h-48 rounded-2xl w-full object-top`} src={item.image} alt="" />
                    <h1 className='text-center text-lg font-semibold text-white'>{item.title}</h1>
                    <h1 className='text-center text-xs text-white'>{item.description.split(" ").slice(0, 10).join(" ")}...</h1>
                   
                    <span className='flex gap-4'>
                      <button className='h-6 w-6 bg-white border-1 text-center flex justify-center items-center' onClick={()=>sub(item._id)}>-</button>
                      <span className='bg-white w-7 h-7 border-1 flex items-center justify-center'>{quantity}</span>
                      <button className='h-6 w-6 bg-white border-1 text-center flex justify-center items-center' onClick={()=>add(item._id)}>+</button> 
                    </span>
                    <button onClick={()=>handle(item._id)} className={`text-white px-3.5 py-1 my-2.5 cursor-pointer rounded-lg font-semibold text-xs tracking-wide transition-all duration-400 ease-linear transform ${item.isNew? "bg-blue-500 scale-105 hover:bg-blue-600":"bg-green-400 scale-100 hover:bg-green-500"}`}>{item.isNew? "Add to cart": "In cart"}</button>
                </div>
            )
        })}
    </div>
  )
}

export default Cart2