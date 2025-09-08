'use client'
import React, { useState, useContext, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { UserContext } from "@/context/UserContext";

const Navbar = () => {
  const [search, setsearch] = useState('')
  const router = useRouter()
  // const [item, setitem] = useState(0) // You might want to fetch this from context or an API
  const [showdropdown, setshowdropdown] = useState(false)
  const { user, logout, cartCount, fetchCartCount } = useContext(UserContext);


  // Fetch cart count when the user logs in
  useEffect(() => {
    if (user) {
      fetchCartCount();
    }
  }, [user, fetchCartCount]);

  const handleChange = (e) => {
    setsearch(e.target.value)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      router.push(`/${search}`)
    }
  }

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const reloadPage = (url) => {
    window.location.href = url;
  };

  return (
    <div className='sticky top-0 z-10 bg-white bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]'>
      <div className="navbar flex sticky z-10 top-0 text-black items-center justify-around h-[8vh] lg:h-[10vh]">
        <div className="flex gap-7 mr-[10vw] pl-[5vw] sm:pl-[0vw] text-center ">
          <Link href={'/'}><div className="md:px-4 py-1 px-3 md:text-3xl text-lg font-serif text-[#222] tracking-wide">Opulenza</div></Link>
        </div>

        {/* <div className='relative sm:block hidden'>
          <input value={search} onChange={handleChange} onKeyDown={handleKeyDown} className=" shadow-sm shadow-slate-400 bg-slate-200 outline-none h-8 sm:h-10 w-[40vw] pl-[3.3vw] relative inline-flex items-center justify-center pr-[1vw] p-0.5 my-2 md:my-1 me-2 overflow-hidden text-sm rounded-xl" type="text" placeholder="Search for Products, Brands and More" />
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" className="search-icon absolute w-4 top-[35%] left-[1vw]"><path fill="gray" d="M11.435 10.063h-.723l-.256-.247a5.92 5.92 0 0 0 1.437-3.87 5.946 5.946 0 1 0-5.947 5.947 5.92 5.92 0 0 0 3.87-1.437l.247.256v.723L14.637 16 16 14.637l-4.565-4.574Zm-5.489 0A4.111 4.111 0 0 1 1.83 5.946 4.111 4.111 0 0 1 5.946 1.83a4.111 4.111 0 0 1 4.117 4.116 4.111 4.111 0 0 1-4.117 4.117Z"></path></svg>
        </div> */}
        <div className='flex'>
          <button onClick={() => { user ? setshowdropdown(!showdropdown) : router.push("/login") }} onBlur={() => { setTimeout(() => { setshowdropdown(false) }, 200); }} id="dropdownAvatarNameButton" data-dropdown-toggle="dropdownAvatarName" className="flex gap-2 hover:bg-blue-500 cursor-pointer font-medium rounded-lg text-sm ml-[7vw] sm:mx-[1.7vw] mx-[0.2vw] px-[0.8vw] py-2 my-1 outline-none items-center" type="button">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="#000000" fill="none">
              <path d="M12 2C17.5237 2 22 6.47778 22 12C22 17.5222 17.5237 22 12 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 21.5C7.81163 21.0953 6.69532 20.5107 5.72302 19.7462M5.72302 4.25385C6.69532 3.50059 7.81163 2.90473 9 2.5M2 10.2461C2.21607 9.08813 2.66019 7.96386 3.29638 6.94078M2 13.7539C2.21607 14.9119 2.66019 16.0361 3.29638 17.0592" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 16.5C10.0726 14.302 13.9051 14.1986 16 16.5M14.2179 9.75C14.2179 10.9926 13.2215 12 11.9925 12C10.7634 12 9.76708 10.9926 9.76708 9.75C9.76708 8.50736 10.7634 7.5 11.9925 7.5C13.2215 7.5 14.2179 8.50736 14.2179 9.75Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div className=' max-w-16 sm:text-base text-sm overflow-hidden text-ellipsis'>{user ? user.username.split(" ")[0] : "Login"}</div>
            {user &&
              <svg className="w-2.5 h-2.5 " aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
              </svg>}
          </button>

          {/* Dropdown menu */}
          {user && showdropdown &&
            <div id="dropdownAvatarName" className={`z-10 absolute top-16 right-[17vw] shadow-slate-300 bg-slate-50 divide-y divide-slate-300 rounded-sm shadow w-44 dark:divide-slate-300`}>
              {/* <Link href={"/profile/Profile_Information"}><div className='flex items-center hover:bg-slate-200 pl-[1vw] py-[0.5vh]'>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 14"><path fill="#2874F1" fillRule="nonzero" d="M7 .333A6.67 6.67 0 0 0 .333 7 6.67 6.67 0 0 0 7 13.667 6.67 6.67 0 0 0 13.667 7 6.67 6.67 0 0 0 7 .333zm0 2c1.107 0 2 .894 2 2 0 1.107-.893 2-2 2s-2-.893-2-2c0-1.106.893-2 2-2zM7 11.8a4.8 4.8 0 0 1-4-2.147C3.02 8.327 5.667 7.6 7 7.6c1.327 0 3.98.727 4 2.053A4.8 4.8 0 0 1 7 11.8z"></path></svg>
              <div className="block px-4 py-2 text-sm text-gray-700 ">My Profile</div>
            </div></Link>
            <Link href={"/profile/My_Orders"}><div className='flex items-center hover:bg-slate-200 pl-[1vw] py-[0.5vh]'>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="12" className="" viewBox="0 0 16 12"><g fill="none" fillRule="evenodd"><path fill="#2874F1" d="M6.038 11.682h8.407c.565 0 1.018-.38 1.13-.855V.847H.426v9.98c0 .475.452.855 1.017.855h2.232v-2.98H1.94L4.776 6l2.996 2.703H6.038v2.98z"></path></g></svg>
              <div className="block px-4 py-2 text-sm text-gray-700 ">Orders</div>
            </div></Link>
            <Link href={"/profile/My_Wishlist"}><div className='flex items-center hover:bg-slate-200 pl-[1vw] py-[0.5vh]'>
              <svg xmlns="http://www.w3.org/2000/svg" className="" width="16" height="14" viewBox="0 0 20 16"><path d="M8.695 16.682C4.06 12.382 1 9.536 1 6.065 1 3.219 3.178 1 5.95 1c1.566 0 3.069.746 4.05 1.915C10.981 1.745 12.484 1 14.05 1 16.822 1 19 3.22 19 6.065c0 3.471-3.06 6.316-7.695 10.617L10 17.897l-1.305-1.215z" fill="#2874F0" className="" stroke="#FFF" fillRule="evenodd" opacity=".9"></path></svg>
              <div className="block px-4 py-2 text-sm text-gray-700 ">Wishlist</div>
            </div></Link> */}
              <div onClick={handleLogout} className='cursor-pointer flex items-center hover:bg-slate-200 pl-[1vw] py-[0.5vh]'>
                <svg width="16" height="16" className="" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#2874F0" strokeWidth="0.3" stroke="#2874F0" d="M13 3h-2v10h2V3zm4.83 2.17l-1.42 1.42C17.99 7.86 19 9.81 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.19 1.01-4.14 2.58-5.42L6.17 5.17C4.23 6.82 3 9.26 3 12c0 4.97 4.03 9 9 9s9-4.03 9-9c0-2.74-1.23-5.18-3.17-6.83z"></path></svg>
                <div className="block px-4 py-2 text-sm text-gray-700 ">Logout</div>
              </div>
            </div>}

          {user && (
            <Link href="/cart" className='relative cursor-pointer justify-center items-center ml-[0.9vw] flex gap-[0.7vw]'>
              <Image src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/header_cart-eed150.svg" alt="Cart" className="_1XmrCc" width="24" height="24" />
              <div className='absolute flex items-center justify-center text-xs bottom-[2vh] left-[0.7vw] bg-red-500 text-white rounded-full w-3 h-3 sm:w-4 sm:h-4'>{cartCount}</div>
              <div className='sm:block hidden'>Cart</div>
            </Link>
          )}
        </div>
      </div>
      {/* <div className='relative text-center sm:hidden z-0 '>
        <input value={search} onChange={handleChange} onKeyDown={handleKeyDown} className="z-10 shadow-sm shadow-slate-400 bg-slate-200 outline-none h-11 sm:h-10 w-[70vw] pl-7 relative inline-flex items-center justify-center pr-[1vw] p-0.5 my-2 md:my-1 me-2 overflow-hidden text-sm rounded-xl" type="text" placeholder="Search for Products" />
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" className="search-icon z-10 absolute w-4 top-[35%] left-[16vw]"><path fill="gray" d="M11.435 10.063h-.723l-.256-.247a5.92 5.92 0 0 0 1.437-3.87 5.946 5.946 0 1 0-5.947 5.947 5.92 5.92 0 0 0 3.87-1.437l.247.256v.723L14.637 16 16 14.637l-4.565-4.574Zm-5.489 0A4.111 4.111 0 0 1 1.83 5.946 4.111 4.111 0 0 1 5.946 1.83a4.111 4.111 0 0 1 4.117 4.116 4.111 4.111 0 0 1-4.117 4.117Z"></path></svg>
      </div> */}
    </div>
  )
}

export default Navbar