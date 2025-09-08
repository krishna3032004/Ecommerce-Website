// "use client"
// import React from 'react'
// import { useState, useEffect, useContext } from 'react'
// import { useRouter } from 'next/navigation'
// import Link from 'next/link'
// import { UserContext } from '@/context/UserContext';


// const Page = () => {
//     const [cartItems, setCartItems] = useState([]);
//     const [products, setproducts] = useState([])


//     const router = useRouter()
//     const [isLoading, setIsLoading] = useState(true);
//     const [totalPrice, setTotalPrice] = useState(0);
//     const [totalItems, setTotalItems] = useState(0);



//     const { user, loading: userLoading } = useContext(UserContext);


//     const getToken = () => localStorage.getItem("token");
//     // useEffect(() => {
//     //     if (status === "loading") {
//     //         // Wait until session is loaded
//     //         setIsLoading(true)

//     //         // return;
//     //     } else {
//     //         if (session) {
//     //             getcart()
//     //             isFormComplete = false

//     //         }
//     //         else if(status!="loading") {
//     //             router.push("/login")
//     //         }

//     //     }
//     // }, [status, session])

//     // Fetch cart data from the new API
//      const getCart = async () => {
//         const token = getToken();
//         if (!token || !user) return;

//         setIsLoading(true);
//         try {
//             const res = await fetch('/api/cart', {
//                 headers: { 'Authorization': `Bearer ${token}` }
//             });
//             if (!res.ok) throw new Error("Failed to fetch cart");
//             const data = await res.json();
//             setCartItems(data);
//         } catch (error) {
//             console.error("Could not load your cart.");
//             console.error(error);
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     useEffect(() => {
//         // Jab tak user context loading state mein hai, intezaar karein
//         if (userLoading) {
//             return;
//         }

//         // Jab loading poori ho jaaye, tab check karein
//         if (user) {
//             getCart();
//         } else {
//             router.push("/login");
//         }
//     }, [user, userLoading]); // <-- user aur userLoading par depend karein


//     // Calculate total price and items whenever cartItems changes
//     useEffect(() => {
//         let items = 0;
//         let price = 0;
//         cartItems.forEach(item => {
//             items += item.quantity;
//             price += item.quantity * item.product.amount;
//         });
//         setTotalItems(items);
//         setTotalPrice(price);
//     }, [cartItems]);

//     // Remove item from cart
//     const removeItem = async (productId) => {
//         const token = getToken();
//         try {
//             const res = await fetch('/api/cart', {
//                 method: 'DELETE',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Authorization': `Bearer ${token}`,
//                 },
//                 body: JSON.stringify({ productId }),
//             });
//             if (!res.ok) throw new Error("Failed to remove item");

//             setCartItems(prev => prev.filter(item => item.product._id !== productId));
//             console.success('Item removed from cart!');
//         } catch (error) {
//             console.error("Could not remove item.");
//         }
//     };

//     // Change quantity of an item
//     // const changeQuantity = async (productId, newQuantity) => {
//     //     const token = getToken();
//     //     const item = cartItems.find(i => i.product._id === productId);
//     //     if (newQuantity < 1 || newQuantity > item.product.quantity) {
//     //         console.warning(`Only ${item.product.quantity} items available!`);
//     //         return;
//     //     }

//     //     try {
//     //         const res = await fetch('/api/cart', {
//     //             method: 'POST', // Using POST to add/update
//     //             headers: {
//     //                 'Content-Type': 'application/json',
//     //                 'Authorization': `Bearer ${token}`,
//     //             },
//     //             body: JSON.stringify({ productId, quantity: newQuantity }),
//     //         });
//     //         console.log("kya yaha dikkat hai ")
//     //         if (!res.ok) throw new Error("Failed to update quantity");
            
//     //         setCartItems(prev => prev.map(item =>
//     //             item.product._id === productId ? { ...item, quantity: newQuantity } : item
//     //         ));
//     //         console.log("kya  yaha yahayaha dikkat hai ")
//     //         console.success('Quantity updated!');
//     //     } catch (error) {
//     //         console.error("Could not update quantity.");
//     //     }
//     // };


//     // --- CORRECTED CHANGE QUANTITY FUNCTION ---
//     const changeQuantity = async (productId, newQuantity) => {
//         const token = getToken();
//         const item = cartItems.find(i => i.product._id === productId);

//         if (newQuantity < 1) return;
//         if (newQuantity > item.product.quantity) {
//              toast.warning(`Only ${item.product.quantity} items available!`);
//              return;
//         }

//         try {
//             const res = await fetch('/api/cart', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
//                 body: JSON.stringify({ productId, quantity: newQuantity }),
//             });

//             if (!res.ok) throw new Error("Failed to update quantity");

//             // API se mile naye data se state ko update karein
//             const updatedCart = await res.json();
//             setCartItems(updatedCart); 
            
//         } catch (error) {
//             // Ab yeh error nahi aana chahiye
//             console.error("Could not update quantity.");
//             console.error(error);
//         }
//     };

//     return (
//         <>
//             <div>
//                 {userLoading || isLoading ? <div className='flex justify-center items-center pt-[38vh] pb-[47vh]'><video className='max-w-[5vh]' src="https://cdnl.iconscout.com/lottie/free/preview/free-loading-animation-download-in-lottie-json-gif-static-svg-file-formats--refresh-reload-processing-load-user-interface-animations-4282536.mp4" autoPlay muted loop="loop" type="video/mp4"></video></div>
//                     :
//                     <div className='block md:flex px-[2vw] bg-slate-200 gap-2 py-[2vh] justify-evenly'>
//                         <div className='min-h-[36vh] mb-2 rounded-lg shadow-slate-300 bg-white md:w-[65vw]'>
//                             <div className='text-lg pl-[3vw] font-semibold p-[1vw] text-blue-400'>My Cart ({totalItems})</div>
//                             <div className='border-t-2'></div>

//                             {cartItems.length > 0 ? (
//                                 cartItems.map((item) => (
//                                     <div key={item.product._id} className='flex gap-4 p-4 border-b'>
//                                         <div className='w-1/4 md:w-1/6'>
//                                             <Link href={`/product/${item.product._id}`}><img className='w-full object-cover' src={item.product.image} alt={item.product.name} /></Link>
//                                         </div>
//                                         <div className='w-3/4 md:w-5/6'>
//                                             <div className='flex justify-between'>
//                                                 <Link href={`/product/${item.product._id}`}><p className='font-semibold hover:text-blue-500'>{item.product.name}</p></Link>
//                                                 <button onClick={() => removeItem(item.product._id)} className='text-red-500 font-semibold'>REMOVE</button>
//                                             </div>
//                                             <p className='text-lg font-bold'>₹{item.product.amount}</p>
//                                             <div className='flex items-center mt-2'>
//                                                 <p>Quantity:</p>
//                                                 <button onClick={() => changeQuantity(item.product._id, item.quantity - 1)} disabled={item.quantity <= 1} className='px-3 py-1 bg-gray-200 rounded-l-full disabled:text-gray-400'>-</button>
//                                                 <span className='px-4'>{item.quantity}</span>
//                                                 <button onClick={() => changeQuantity(item.product._id, item.quantity + 1)} disabled={item.quantity >= item.product.quantity} className='px-3 py-1 bg-gray-200 rounded-r-full disabled:text-gray-400'>+</button>
//                                             </div>
//                                             {item.quantity > item.product.quantity && <p className='text-red-500 text-sm mt-2'>Only {item.product.quantity} left in stock!</p>}
//                                         </div>
//                                     </div>
//                                 ))
//                             ) : (
//                                 <div className='flex flex-col mt-[5vh] justify-center items-center'>
//                                     <img className='w-[15vw]' src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" alt="" />
//                                     <div className='mt-[2vh]'>Your cart is empty!</div>
//                                     <div className='text-xs my-[2vh]'>Add items to it now.</div>
//                                     <Link href={"/"}><div className='px-[6vw] cursor-pointer bg-blue-500 text-center text-white py-[1vh] mt-[0.5]'>Shop now</div></Link>
//                                 </div>
//                             )}
//                         </div>

//                         {cartItems.length > 0 &&
//                             <div className='md:w-[30vw] h-fit sticky top-20'>
//                                 <div className='shadow-sm bg-white p-4 rounded-lg'>
//                                     <h3 className='font-semibold text-slate-500 border-b pb-2'>PRICE DETAILS</h3>
//                                     <div className='flex justify-between py-2'>
//                                         <p>Price ({totalItems} items)</p>
//                                         <p>₹{totalPrice}</p>
//                                     </div>
//                                     <div className='flex justify-between py-2'>
//                                         <p>Delivery Charges</p>
//                                         <p className='text-green-500'>Free</p>
//                                     </div>
//                                     <div className='border-t-2 mt-2 pt-2 flex justify-between font-bold text-lg'>
//                                         <p>Total Amount</p>
//                                         <p>₹{totalPrice}</p>
//                                     </div>
//                                     <button className='w-full mt-4 bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600'>
//                                         PLACE ORDER
//                                     </button>
//                                 </div>
//                             </div>
//                         }
//                     </div>}
//             </div>
//         </>
//     )
   
// }

// export default Page






















"use client"
import React, { useState, useEffect, useContext } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { UserContext } from '@/context/UserContext';

const Page = () => {
    const [cartItems, setCartItems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [totalPrice, setTotalPrice] = useState(0);
    const [totalItems, setTotalItems] = useState(0);
    
    const { user, loading: userLoading } = useContext(UserContext); 
    const router = useRouter();

    const getToken = () => localStorage.getItem("token");

    const getCart = async () => {
        const token = getToken();
        if (!token || !user) return;

        setIsLoading(true);
        try {
            const res = await fetch('/api/cart', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (!res.ok) throw new Error("Failed to fetch cart");
            const data = await res.json();
            setCartItems(data);
        } catch (error) {
            console.error("Could not load your cart:", error);
        } finally {
            setIsLoading(false);
        }
    };
    
    useEffect(() => {
        if (userLoading) return;
        if (user) {
            getCart();
        } else {
            router.push("/login");
        }
    }, [user, userLoading]);

    useEffect(() => {
        let items = 0;
        let price = 0;
        cartItems.forEach(item => {
            if (item && item.product) {
                items += item.quantity;
                price += item.quantity * item.product.amount;
            }
        });
        setTotalItems(items);
        setTotalPrice(price);
    }, [cartItems]);

    const removeItem = async (productId) => {
        const token = getToken();
        try {
            const res = await fetch('/api/cart', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ productId }),
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || "Failed to remove item");
            }
            
            setCartItems(prev => prev.filter(item => item.product._id !== productId));
        } catch (error) {
            console.error("Could not remove item:", error);
        }
    };

    const changeQuantity = async (productId, newQuantity) => {
        const token = getToken();
        const item = cartItems.find(i => i.product._id === productId);

        if (newQuantity < 1 || newQuantity > item.product.quantity) {
             return;
        }

        try {
            const res = await fetch('/api/cart', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ productId, quantity: newQuantity }),
            });
            
            if (!res.ok) {
                 const errorData = await res.json();
                 throw new Error(errorData.message || "Failed to update quantity");
            }

            const updatedCart = await res.json();
            setCartItems(updatedCart); 
            
        } catch (error) {
            console.error("Could not update quantity:", error);
        }
    };

    if (userLoading || isLoading) {
        return <div className='flex justify-center items-center pt-[38vh] pb-[47vh]'><video className='max-w-[5vh]' src="https://cdnl.iconscout.com/lottie/free/preview/free-loading-animation-download-in-lottie-json-gif-static-svg-file-formats--refresh-reload-processing-load-user-interface-animations-4282536.mp4" autoPlay muted loop type="video/mp4"></video></div>;
    }

    return (
        <div className='block md:flex gap-2 px-[2vw] bg-slate-200 py-[2vh] justify-evenly'>
            <div className='min-h-[36vh] mb-2 rounded-lg shadow-slate-300 bg-white md:w-[65vw]'>
                <div className='text-lg pl-[3vw] font-semibold p-[1vw] text-blue-400'>My Cart ({totalItems})</div>
                <div className='border-t-2'></div>
                
                {cartItems.length > 0 ? (
                    cartItems.map((item) => (
                        <div key={item.product._id} className='flex gap-4 p-4 border-b'>
                            <div className='w-1/4 md:w-1/6 flex-shrink-0'>
                                <Link href={`/product/${item.product._id}`}><img className='w-full object-cover' src={item.product.image} alt={item.product.name} /></Link>
                            </div>
                            <div className='w-3/4 md:w-5/6'>
                                <div className='flex justify-between'>
                                    <Link href={`/product/${item.product._id}`}><p className='font-semibold hover:text-blue-500'>{item.product.name}</p></Link>
                                    <button onClick={() => removeItem(item.product._id)} className='text-red-500 font-semibold text-sm'>REMOVE</button>
                                </div>
                                <p className='text-lg font-bold'>₹{item.product.amount}</p>
                                <div className='flex items-center mt-2'>
                                    <p className='mr-2'>Quantity:</p>
                                    <button onClick={() => changeQuantity(item.product._id, item.quantity - 1)}  className='px-3 py-1 bg-gray-200 rounded-l-full disabled:text-gray-400'>-</button>
                                    <span className='px-4 py-1 bg-white border-t border-b'>{item.quantity}</span>
                                    <button onClick={() => changeQuantity(item.product._id, item.quantity + 1)} className='px-3 py-1 bg-gray-200 rounded-r-full disabled:text-gray-400'>+</button>
                                </div>
                                {item.quantity > item.product.quantity && <p className='text-red-500 text-sm mt-2'>Only {item.product.quantity} left in stock!</p>}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className='flex flex-col mt-[5vh] justify-center items-center'>
                        <img className='w-[15vw]' src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" alt="Empty cart" />
                        <div className='mt-[2vh]'>Your cart is empty!</div>
                        <div className='text-xs my-[2vh]'>Add items to it now.</div>
                        <Link href={"/"}><div className='px-[6vw] cursor-pointer bg-blue-500 text-center text-white py-[1vh] mt-[0.5] rounded'>Shop now</div></Link>
                    </div>
                )}
            </div>

            {cartItems.length > 0 &&
                <div className='md:w-[30vw] h-fit sticky top-20 mt-4 md:mt-0'>
                    <div className='shadow-sm bg-white p-4 rounded-lg'>
                        <h3 className='font-semibold text-slate-500 border-b pb-2'>PRICE DETAILS</h3>
                        <div className='flex justify-between py-2'>
                            <p>Price ({totalItems} items)</p>
                            <p>₹{totalPrice}</p>
                        </div>
                         <div className='flex justify-between py-2'>
                            <p>Delivery Charges</p>
                            <p className='text-green-500'>Free</p>
                        </div>
                        <div className='border-t-2 mt-2 pt-2 flex justify-between font-bold text-lg'>
                            <p>Total Amount</p>
                            <p>₹{totalPrice}</p>
                        </div>
                        <button className='w-full mt-4 bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600'>
                            PLACE ORDER
                        </button>
                    </div>
                </div>
            }
        </div>
    );
};

export default Page;