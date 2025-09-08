"use client"
import React, { useState, useEffect, useContext, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { UserContext } from '@/context/UserContext';

// Child component that receives the resolved slug
function ProductDetail({ slug }) {
    const [product, setProduct] = useState(null);
    const [count, setCount] = useState(1);
    const [isInCart, setIsInCart] = useState(false);
    const [isInWishlist, setIsInWishlist] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    
    const { user } = useContext(UserContext);
    const router = useRouter();
    
    const getToken = () => typeof window !== 'undefined' ? localStorage.getItem("token") : null;

    useEffect(() => {
        const getProductData = async () => {
            if (!slug) return;
            setIsLoading(true);
            try {
                const res = await fetch(`/api/products/${slug}`);
                if (!res.ok) throw new Error("Product not found");
                const productData = await res.json();
                setProduct(productData);
                if (productData.quantity === 0) setCount(0);

                if (user) {
                    const token = getToken();
                    // NOTE: You might want to create a dedicated API to get user-specific product status
                    // For now, let's assume you have an endpoint like this.
                    // Replace '/api/user/status-for-product/' with your actual endpoint.
                    const statusRes = await fetch(`/api/user/status-for-product/${slug}`, {
                         headers: { 'Authorization': `Bearer ${token}` }
                    });
                     if(statusRes.ok){
                        const statusData = await statusRes.json();
                        setIsInWishlist(statusData.isInWishlist);
                        setIsInCart(statusData.isInCart);
                     }
                }
            } catch (error) {
                console.error("Failed to fetch data:", error);
            } finally {
                setIsLoading(false);
            }
        };

        getProductData();
    }, [slug, user]);

    const handleWishlistToggle = async () => {
        if (!user) {
            router.push('/login');
            return;
        }
        const token = getToken();
        
        try {
            const res = await fetch('/api/wishlist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ productId: product._id })
            });
            if (!res.ok) throw new Error("Failed to update wishlist");
            setIsInWishlist(prev => !prev);
        } catch (error) {
            console.error(error);
        }
    };
    
    const handleAddToCart = async () => {
        if (!user) {
            router.push('/login');
            return;
        }
        const token = getToken();
        try {
             const res = await fetch('/api/cart', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ productId: product._id, quantity: count })
            });
            if (!res.ok) throw new Error("Failed to add to cart");
            setIsInCart(true);
        } catch (error) {
            console.error(error);
        }
    };

    if (isLoading || !product) {
        return <div className='flex justify-center items-center pt-[38vh] pb-[47vh]'><video className='max-w-[5vh]' src="https://cdnl.iconscout.com/lottie/free/preview/free-loading-animation-download-in-lottie-json-gif-static-svg-file-formats--refresh-reload-processing-load-user-interface-animations-4282536.mp4" autoPlay muted loop type="video/mp4"></video></div>;
    }

    return (
        <div className='sm:flex-row flex-col flex gap-10 justify-center my-5'>
            <div className='mx-6 flex flex-col gap-8'>
                <div className='overflow-hidden flex justify-center'>
                    <img src={product.image} alt={product.name} />
                </div>
                
            </div>
            <div className='sm:w-[54vw] mx-5'>
                <div className='font-semibold text-xl sm:text-2xl'>{product.name}</div>
                <div className='my-7 text-gray-400 text-sm'>
                    {product.message || "A high-quality product you'll love. Made with the finest materials."}
                </div>
                <div className='border-[0.1px] w-full border-gray-100'></div>
                <div className='flex gap-4 my-5 items-center'>
                    <div className='font-semibold text-lg text-gray-400 decoration-2 line-through'>₹{product.old_amount}</div>
                    <div className='font-semibold text-xl text-black'>₹{product.amount}</div>
                </div>
                <div className='border-[0.1px] w-full border-gray-100'></div>
                
                <div className='my-3 mt-6 font-semibold'>Choose a Quantity</div>
                <div className='flex lg:flex-row flex-col my-4 mb-10 lg:justify-between lg:items-center lg:text-center'>
                    <div className='flex items-center'>
                        <button onClick={() => setCount(prev => Math.max(1, prev - 1))} disabled={count <= 1} className="bg-gray-200 cursor-pointer px-5 text-lg rounded-l-full py-2 disabled:text-gray-300">-</button>
                        <div className='bg-gray-200 px-4 text-lg py-2'>{count}</div>
                        <button onClick={() => setCount(prev => Math.min(product.quantity, prev + 1))} disabled={count >= product.quantity} className="bg-gray-200 cursor-pointer px-5 text-lg rounded-r-full py-2 disabled:text-gray-300">+</button>
                        
                        <div className='text-sm ml-4'>
                            {product.quantity > 0 ? (
                                <>
                                    <div className='flex gap-1'>
                                        <div>Only</div>
                                        <div className='text-orange-400'>{product.quantity} items</div>
                                        <div>left!</div>
                                    </div>
                                    <div>{"Don't miss it"}</div>
                                </>
                            ) : (
                                <div className='text-sm text-red-500'>This product is currently Out of Stock</div>
                            )}
                        </div>
                    </div>
                    
                    {product.quantity >= 1 &&
                    <div className='lg:mt-0 mt-6'>
                        <div className='gap-2 sm:flex hidden'>
                            <button onClick={() => router.push('/cart')} className='rounded-full cursor-pointer border-[1.5px] text-sm border-red-300 bg-red-500 text-white px-6 py-3'>Buy Now</button>
                            {isInCart ? (
                                <button onClick={() => router.push('/cart')} className='cursor-pointer rounded-full border-[1.5px] text-sm bg-orange-700 border-red-300 text-white px-6 py-3'>Go To Cart</button>
                            ) : (
                                <button onClick={handleAddToCart} className='cursor-pointer rounded-full border-[1.5px] text-sm border-red-300 text-red-300 px-6 py-3'>Add To Cart</button>
                            )}
                        </div>
                        <div className='flex left-0 text-center sm:hidden fixed bottom-0 w-full bg-white'>
                            <button onClick={() => router.push('/cart')} className='cursor-pointer border-[1.5px] w-1/2 text-sm border-red-300 bg-red-500 text-white px-6 py-4'>Buy Now</button>
                             {isInCart ? (
                                <button onClick={() => router.push('/cart')} className='cursor-pointer w-1/2 border-l-0 border-[1.5px] text-sm bg-orange-700 border-red-300 text-white px-6 py-4'>Go To Cart</button>
                            ) : (
                                <button onClick={handleAddToCart} className='cursor-pointer w-1/2 border-l-0 border-[1.5px] text-sm border-red-300 text-red-300 px-6 py-4'>Add To Cart</button>
                            )}
                        </div>
                    </div>
                    }
                </div>

                 <div className='border-[0.1px] w-full border-gray-100'></div>
                 <div className='flex flex-col my-7 gap-3'>
                     <div className='text-sm font-semibold'>PRODUCT INFO</div>
                     <div className='text-xs'>We guarantee our products are 100% authentic and of the highest quality. Each item is carefully inspected before shipping.</div>
                 </div>
                 <div className='flex flex-col my-7 gap-3'>
                     <div className='text-sm font-semibold'>RETURN & REFUND POLICY</div>
                     <div className='text-xs'>Easy 10-day return and refund policy. If you are not satisfied with the product, you can return it for a full refund.</div>
                 </div>
            </div>
        </div>
    );
}

// Main parent component
const Page = ({ params }) => {
    // React.use() unwraps the params promise
    const resolvedParams = use(params);
    return <ProductDetail slug={resolvedParams.slug1} />;
};

export default Page;