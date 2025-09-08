"use client"
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
// import { useSession } from "next-auth/react";
import ReactMarkdown from "react-markdown";
import { Send, Loader2 } from "lucide-react";

export default function Home() {
  // const { data: session, status } = useSession()
  const [current, setcurrent] = useState(0);
  const [featured, setfeatured] = useState([])
  const [isLoading, setIsLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const [reverseAnimation, setReverseAnimation] = useState(false);

  const [newProducts, setNewProducts] = useState([]); // Filtered products ke liye naya state
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: ''
  });
  useEffect(() => {
    // Start hiding animation after 3 seconds
    const timer = setTimeout(() => {
      setReverseAnimation(true);
    }, 3000);

    // Fully hide after 5 seconds


    return () => {
      clearTimeout(timer);
    };
  }, []);

  const getNewProducts = async () => {
    setIsLoading(true);
    const query = new URLSearchParams(filters).toString();
    try {
      const res = await fetch(`/api/products?${query}`);
      const data = await res.json();
      setNewProducts(data);
    } catch (err) {
      console.error("Error fetching new products:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Yeh useEffect tab chalega jab bhi koi filter badlega
  useEffect(() => {
    getNewProducts();
  }, [filters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const categories = ["bags", "books", "homeitem", "jeans", "shoes", "tshirts", "accessories"];



  const slides = [
    {
      id: 1,
      title: "abs",
      img: "https://rukminim1.flixcart.com/fk-p-flap/1600/270/image/50ab47d8cd7d9ce1.jpg?q=20",
    },
    {
      id: 2,
      title: "aig",
      img: "https://rukminim2.flixcart.com/fk-p-flap/1620/270/image/c928b14a5cddaf18.jpg?q=20",
    },
    {
      id: 3,
      title: "sihdk",
      img: "https://rukminim2.flixcart.com/fk-p-flap/1620/270/image/21c72584989b09a9.jpg?q=20",
    },
    {
      id: 4,
      title: "sihdk",
      img: "https://rukminim2.flixcart.com/fk-p-flap/1620/270/image/df71df999c4d6023.jpg?q=20",
    }
  ]

  const extendedSlides = [...slides, slides[0]];



  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setcurrent((prevIndex) => prevIndex + 1);
    }, 3000); // Auto-slide every 4 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Reset transition when reaching the duplicated last item
    if (current === slides.length) {
      setTimeout(() => {
        setIsTransitioning(false);
        setcurrent(0);
      }, 500); // Match transition duration
    } else {
      setTimeout(() => {
        setIsTransitioning(true);
      }, 1000);
      // setIsTransitioning(true);
    }
  }, [current]);


  // useEffect(() => {
  //   if (current === slides.length) {
  //     setTimeout(() => {
  //       setIsTransitioning(false); // Disable transition to jump instantly
  //       console.log("hello bhai")
  //       setcurrent(0);
  //     }, 2000); // Wait for transition to finish before resetting
  //   } else {
  //     setIsTransitioning(true);
  //   }
  // }, [current]);


  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setcurrent((prev) => (prev + 1));
  //   }, 3000); // Change every 3 seconds

  //   return () => clearInterval(interval);
  // }, []);

  useEffect(() => {

    getfeatured()


  }, [])


  const getfeatured = async () => {
    setIsLoading(true);
    try {
      let res = await fetch("/api/featured");
      let data = await res.json();
      setfeatured(data);
    } catch (err) {
      console.error("Error fetching featured:", err);
    }
    setIsLoading(false);
  };



  // const getfeatured = async () => {
  //   setIsLoading(true)
  //   let b = await fetchfeatured()
  //   // let a = b.toObject({ flattenObjectIds: true })
  //   let a = JSON.parse(b);

  //   setfeatured(a)
  //   setIsLoading(false)
  // }

  const reloadPage = (url) => {
    window.location.href = url;
  };
  return (
    <>
      {isLoading ? <div className='flex justify-center items-center pt-[38vh] pb-[47vh]'><video className='max-w-[5vh]' src="https://cdnl.iconscout.com/lottie/free/preview/free-loading-animation-download-in-lottie-json-gif-static-svg-file-formats--refresh-reload-processing-load-user-interface-animations-4282536.mp4" autoPlay="autoplay" muted loop="loop" type="video/mp4"></video></div>
        :
        <div className="relative top-0 z-[0] min-h-screen w-[100vw] bg-white bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]">
          {/* <Navbar /> */}
          <div className="      overflow-hidden text-black w-[82vw] m-auto rounded-md flex  object-fill  "  >
            <div className={`flex ${isTransitioning ? "transition-transform duration-500 ease-in-out" : ""}`} style={{ transform: `translateX(-${current * 20}%)` }}>
              {/* <div className={`flex ${isTransitioning ? "transition-transform duration-1000" : "transition-transform duration-0"}`} style={{ transform: `translateX(-${current * 82}vw)` }}> */}
              {extendedSlides.map((slide, i) => (
                <div key={i} className=" w-[82vw] " >
                  <div className="w-[82vw] relative z-0">
                    <img className="w-full object-cover overflow-hidden  min-h-[15vh]  max-h-[30vh]" src={slide.img} alt="" />

                  </div>
                </div>
              ))
              }
            </div>

          </div>
          <div className="absolute m-auto left-[42vw] sm:left-[47vw] flex gap-4">
            {slides.map((slide, index) => (
              <div key={index} className={`w-3 h-3 rounded-full ring-1 ring-gray-600 cursor-pointer flex items-center justify-center ${current % slides.length === index ? "scale-150" : ""}`} onClick={() => setcurrent(index)}>
                {current % slides.length === index && (
                  <div className="w-[6px] h-[6px] bg-gray-600 cursor-pointer rounded-full"></div>
                )}
              </div>
            ))}
          </div>

          <div className=" text-black w-[81vw] m-auto my-10 ">
            <div className="font-semibold text-lg my-10">Featured Products</div>
            <div className="md:flex gap-[3vw] hidden ">
              {featured.map((produc, index) => {
                if (index < 6) {
                  return <div key={index} className="relative">
                    <Link href={`/product/${produc._id}`} target="_blank" rel="noopener noreferrer"><div key={produc.index} className=" w-[11vw]  border-[0.2vh] border-gray-300 p-[1vw]  ">
                      <div className="w-[100%] h-[70%] ">
                        <img className="h-[10vw]  object-cover overflow-hidden rounded-xl" alt="" src={produc.image} width={250} />
                      </div>
                      <div>
                        <div className="flex my-2 gap-[1vw] font-semibold text-[10px] md:text-sm justify-between">
                          <div className="max-h-[10vh] overflow-hidden text-ellipsis line-clamp-5 break-words" style={{
                            display: '-webkit-box',
                            WebkitBoxOrient: 'vertical',
                            WebkitLineClamp: 2, // Adjust the number of lines to fit the height
                          }}>{produc.name}</div>
                          <div className=" text-[9px] md:text-xs ">₹{produc.amount}</div>
                        </div>
                        {/* <div className=" text-xs text-zinc-400">Cozy knitwear essential.</div> */}
                      </div>
                    </div></Link>
                    {/* <div className='w-[5vh] h-[5vh] absolute left-[12vw] top-[1vh]  flex justify-center items-center  rounded-full'>
                      <svg xmlns="http://www.w3.org/2000/svg" onClick={async () => {
                        if (session) {
                          await handleClick(produc._id, produc.wishlist)
                        }
                        else {
                          alert("first do login")
                        }
                      }
                      } className={`cursor-pointer ${produc.wishlist ? 'opacity-100' : 'opacity-20'}`} width="24" height="24" viewBox="0 0 20 16"><path d="M8.695 16.682C4.06 12.382 1 9.536 1 6.065 1 3.219 3.178 1 5.95 1c1.566 0 3.069.746 4.05 1.915C10.981 1.745 12.484 1 14.05 1 16.822 1 19 3.22 19 6.065c0 3.471-3.06 6.316-7.695 10.617L10 17.897l-1.305-1.215z" fill={produc.wishlist ? "#ff4343" : "#000"} fill-rule="evenodd" opacity=".9"></path></svg>
                    </div> */}
                    {/* <button onClick={(e) => updatecart(produc._id)} className="border-2 w-[6vw] rounded-full hover:bg-red-300 hover:text-white text-center border-red-300 text-red-300 text-xs py-1 my-3">Add to Cart</button> */}


                  </div>
                }
              }
                // )
              )
              }

            </div>
            <div className="md:hidden gap-[7vw] flex flex-wrap">
              {featured.map((produc, index) => {
                if (index < 6) {
                  return <div key={index} className="relative">
                    <Link href={`/product/${produc._id}`} target="_blank" rel="noopener noreferrer"><div key={produc.index} className=" w-[22vw]   ">
                      <div className="w-[100%] h-[70%]  ">
                        <img className="h-[30vw] object-cover overflow-hidden rounded-xl" alt="" src={produc.image} width={250} />
                      </div>
                      <div>
                        <div className="flex my-2 mb-1 gap-[1vw] font-semibold text-sm justify-between">
                          <div className="max-h-[10vh] text-[13px] overflow-hidden text-ellipsis line-clamp-5 break-words" style={{
                            display: '-webkit-box',
                            WebkitBoxOrient: 'vertical',
                            WebkitLineClamp: 2, // Adjust the number of lines to fit the height
                          }}>{produc.name}</div>
                          <div className="text-xs">₹{produc.amount}</div>
                        </div>
                        {/* <div className=" text-[10px] text-zinc-400">Free Delievery.</div> */}
                      </div>
                    </div></Link>
                    {/* <div className='w-[5vh] h-[5vh] absolute left-[12vw] top-[1vh]  flex justify-center items-center  rounded-full'>
                      <svg xmlns="http://www.w3.org/2000/svg" onClick={async () => {
                        if (session) {
                          await handleClick(produc._id, produc.wishlist)
                        }
                        else {
                          alert("first do login")
                        }
                      }
                      } className={`cursor-pointer ${produc.wishlist ? 'opacity-100' : 'opacity-20'}`} width="24" height="24" viewBox="0 0 20 16"><path d="M8.695 16.682C4.06 12.382 1 9.536 1 6.065 1 3.219 3.178 1 5.95 1c1.566 0 3.069.746 4.05 1.915C10.981 1.745 12.484 1 14.05 1 16.822 1 19 3.22 19 6.065c0 3.471-3.06 6.316-7.695 10.617L10 17.897l-1.305-1.215z" fill={produc.wishlist ? "#ff4343" : "#000"} fill-rule="evenodd" opacity=".9"></path></svg>
                    </div> */}
                    {/* <button onClick={(e) => updatecart(produc._id)} className="border-2 w-[6vw] rounded-full hover:bg-red-300 hover:text-white text-center border-red-300 text-red-300 text-xs py-1 my-3">Add to Cart</button> */}


                  </div>
                }
              }
                // )
              )
              }

            </div>
          </div>

          {/* >>>>>>>> HIGHLIGHT START: NEW PRODUCTS SECTION AB FILTERS KE SAATH HAI <<<<<<<<<< */}
          <div className=" text-black w-[81vw] flex flex-col justify-center m-auto my-10 ">
            <div className="font-semibold my-10 text-lg">New Products</div>

            {/* Filters UI */}
            <div className="flex flex-col md:flex-row gap-4 mb-8 p-4 bg-gray-50 border-gray-200 rounded-lg border">
              <div className="flex-1">
                <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
                <select name="category" id="category" value={filters.category} onChange={handleFilterChange} className="mt-1 block w-full p-2 border border-gray-200 outline-none rounded-md">
                  <option value="">All</option>
                  {categories.map(cat => <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>)}
                </select>
              </div>
              <div className="flex-1">
                <label htmlFor="minPrice" className="block text-sm font-medium text-gray-700">Price Range</label>
                <div className="flex items-center gap-2 mt-1">
                  <input type="number" name="minPrice" placeholder="Min" value={filters.minPrice} onChange={handleFilterChange} className="w-full p-2 border border-gray-300 outline-none rounded-md" />
                  <span>-</span>
                  <input type="number" name="maxPrice" placeholder="Max" value={filters.maxPrice} onChange={handleFilterChange} className="w-full p-2 border border-gray-300 outline-none rounded-md" />
                </div>
              </div>
            </div>

            {/* Filtered Products Grid */}
            {isLoading ? (
              <div className='flex justify-center items-center py-20'><video className='max-w-[5vh]' src="https://cdnl.iconscout.com/lottie/free/preview/free-loading-animation-download-in-lottie-json-gif-static-svg-file-formats--refresh-reload-processing-load-user-interface-animations-4282536.mp4" autoPlay muted loop type="video/mp4"></video></div>
            ) : (
              // <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-40">
              //   {newProducts.length > 0 ? newProducts.map((product) => (
              //     <Link href={`/product/${product._id}`} key={product._id}>
              //       <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow group">
              //         <div className="overflow-hidden h-48">
              //           <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              //         </div>
              //         <div className="p-4">
              //           <h2 className="text-md font-semibold truncate" title={product.name}>{product.name}</h2>
              //           <p className="text-gray-800 mt-1 font-bold">₹{product.amount}</p>
              //         </div>
              //       </div>
              //     </Link>
              //   )) : (
              //     <p className="col-span-full text-center text-gray-500 py-10">No products found matching your criteria.</p>
              //   )}
              // </div>
              <>
              <div className="md:flex hidden gap-16  flex-wrap mb-40">
                {newProducts.map((product) => {
                  // if (index >= 4 && index < 12) {
                  return <div key={product._id} className="relative">
                    <Link href={`/product/${product._id}`} target="_blank" rel="noopener noreferrer"><div key={product._id} className=" min-w-36 max-w-[20vw] lg:max-w-[15vw]  ">
                      <div className="w-[100%] h-[70%]">
                        <img className="h-[37vh] object-cover overflow-hidden" alt="" src={product.image} width={250} />
                      </div>
                      <div>
                        <div className="flex my-2 gap-[1vw] font-semibold text-sm justify-between">
                          <div className="max-h-[10vh] overflow-hidden text-ellipsis line-clamp-5 break-words" style={{
                            display: '-webkit-box',
                            WebkitBoxOrient: 'vertical',
                            WebkitLineClamp: 3, // Adjust the number of lines to fit the height
                          }}>{product.name}</div>
                          <div>₹{product.amount}</div>
                        </div>
                        <div className=" text-xs text-zinc-400">Cozy knitwear essential.</div>
                      </div>
                    </div></Link>
                    {/* <div className='w-[5vh] h-[5vh] absolute left-[12vw] top-[1vh]  flex justify-center items-center  rounded-full'>
                      <svg xmlns="http://www.w3.org/2000/svg" onClick={async () => {
                        if (session) {
                          await handleClick(produc._id, produc.wishlist)
                        }
                        else {
                          alert("first do login")
                        }
                      }
                      } className={`cursor-pointer ${produc.wishlist ? 'opacity-100' : 'opacity-20'}`} width="24" height="24" viewBox="0 0 20 16"><path d="M8.695 16.682C4.06 12.382 1 9.536 1 6.065 1 3.219 3.178 1 5.95 1c1.566 0 3.069.746 4.05 1.915C10.981 1.745 12.484 1 14.05 1 16.822 1 19 3.22 19 6.065c0 3.471-3.06 6.316-7.695 10.617L10 17.897l-1.305-1.215z" fill={produc.wishlist ? "#ff4343" : "#000"} fill-rule="evenodd" opacity=".9"></path></svg>
                    </div> */}
                    {/* <div onClick={(e) => {

                      updatecart(produc._id)
                    }} className="border-2 w-[6vw] cursor-pointer rounded-full hover:bg-red-300 hover:text-white text-center border-red-300 text-red-300 text-xs py-1 my-3">Add to Cart</div> */}
                  </div>
                  // }
                }
                  // )
                )}

              </div>
              <div className="flex gap-[12vw] md:hidden flex-wrap mb-40">
              {featured.map((produc, index) => {
                if (index >= 6 && index < 14) {
                  return <div key={index} className="relative">
                    <Link href={`/product/${produc._id}`} target="_blank" rel="noopener noreferrer"><div key={produc.index} className=" w-[34vw]   ">
                      <div className="w-[100%] h-[70%]">
                        <img className="h-[40vw] object-cover overflow-hidden" alt="" src={produc.image} width={250} />
                      </div>
                      <div>
                        <div className="flex my-2 gap-[1vw] font-semibold text-sm justify-between">
                          <div className="max-h-[10vh] text-[13px] overflow-hidden text-ellipsis line-clamp-5 break-words" style={{
                            display: '-webkit-box',
                            WebkitBoxOrient: 'vertical',
                            WebkitLineClamp: 2, // Adjust the number of lines to fit the height
                          }}>{produc.name}</div>
                          <div>₹{produc.amount}</div>
                        </div>
                        {/* <div className=" text-xs text-zinc-400">Cozy knitwear essential.</div> */}
                      </div>
                    </div></Link>
                    {/* <div className='w-[5vh] h-[5vh] absolute left-[12vw] top-[1vh]  flex justify-center items-center  rounded-full'>
                      <svg xmlns="http://www.w3.org/2000/svg" onClick={async () => {
                        if (session) {
                          await handleClick(produc._id, produc.wishlist)
                        }
                        else {
                          alert("first do login")
                        }
                      }
                      } className={`cursor-pointer ${produc.wishlist ? 'opacity-100' : 'opacity-20'}`} width="24" height="24" viewBox="0 0 20 16"><path d="M8.695 16.682C4.06 12.382 1 9.536 1 6.065 1 3.219 3.178 1 5.95 1c1.566 0 3.069.746 4.05 1.915C10.981 1.745 12.484 1 14.05 1 16.822 1 19 3.22 19 6.065c0 3.471-3.06 6.316-7.695 10.617L10 17.897l-1.305-1.215z" fill={produc.wishlist ? "#ff4343" : "#000"} fill-rule="evenodd" opacity=".9"></path></svg>
                    </div> */}
                    {/* <div onClick={(e) => {

                      updatecart(produc._id)
                    }} className="border-2 w-[6vw] cursor-pointer rounded-full hover:bg-red-300 hover:text-white text-center border-red-300 text-red-300 text-xs py-1 my-3">Add to Cart</div> */}
                  </div>
                }
              }
                // )
              )}

            </div>
              </>

            )}
          </div>
          {/* >>>>>>>> HIGHLIGHT END <<<<<<<<<< */}
          {/* <Footer /> */}
        </div>
      }

    </>
  );
}
