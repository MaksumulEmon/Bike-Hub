import React from 'react';

const Cart = ({ carts, setCarts }) => {

    const totalPrice = carts.reduce((sum, item) =>
        sum + item.price, 0)

    const handlePrement = () => {
        setCarts([])
    }

    const handleDelete =(item) =>{
        const filterArray = carts.filter(c =>  c.id !== item.id)
        setCarts(filterArray)
    }
    return (
        <div className='max-w-7xl mx-auto'>


            {
                carts.length === 0 ? <h1 className='text-3xl font-extrabold text-purple-500 text-center'> No Carts Avaialble</h1> :
                    <>
                        <div className=' '>

                            <h1 className='text-center'>Cart Is here</h1>
                            <div className='space-y-4 rounded-2xl'>
                                {
                                    carts.map(item => <div key={item.id} className='space-y-6'>
                                        <div className='border-2 border-solid border-[pink] flex justify-between items-center p-4 '>
                                            <div className='flex gap-3 justify-center items-center'>
                                                <img src={item.image} alt="" className='h-20 w-20' />
                                                <h1>{item.name}</h1>
                                            </div>

                                            <div className='flex gap-5 items-center'>
                                                <h1>{item.price}</h1>
                                                <button onClick ={() =>handleDelete(item)} className='btn rounded-full bg-red-400'>X</button>
                                            </div>

                                        </div>

                                    </div>)
                                }
                            </div>

                            <div className='flex justify-between items-center mt-5 bg-blue-400 p-5'>
                                <h3 className='text-4xl font-bold text-white'>Total</h3>
                                <h3 className='text-4xl font-bold text-white'>{totalPrice}</h3>

                            </div>


                            <button onClick={handlePrement} className='w-full bg-purple-500 mt-5 p-3 rounded-2xl'>
                                Cheack Out procedd
                            </button>

                        </div>
                    </>
            }
        </div>
    );
};

export default Cart;