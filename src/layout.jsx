import React, { useRef } from 'react'
import { useLocation } from 'react-router-dom'
import SideBar from './category/categry'



const Layout = ({children}) => {

    const barIcon = useRef();
    const sideBarIcon = useRef();
    const timeBarIcon = useRef();

    const location = useLocation();

    const hideSideBarRoute = ["/", "/signIn"];
    const shouldhideSidebar = hideSideBarRoute.includes(location.pathname);

    const sideBarShow = ()=>{
      sideBarIcon.current.style.display = "block",
      barIcon.current.style.display = "none";
      timeBarIcon.current.style.display = "block"
    }

    const moveItem = () =>{
      sideBarIcon.current.style.display = "none",
      barIcon.current.style.display = "block";
      timeBarIcon.current.style.display = "none"
    }
  return (
    
        <div className='w-full'>
      
       <div className='w-full relative flex justify-between'>
        {!shouldhideSidebar && (<div className='md:block hidden z-60 lg:w-[18%] md:w-[23%] sm:w-[27%] w-[50%] bg-white absolute fixed top-0 left-0 h-[100vh]' ref={sideBarIcon}>
        <SideBar/>
        
          <button ref={timeBarIcon}
            className="hidden absolute top-2 left-[81%] z-50 cursor-pointer"
            onClick={moveItem}
          >
            <i class="fa-regular fa-circle-xmark text-[19px]"></i>
            
          </button>
        
        </div>)}

        {!shouldhideSidebar && (<button className='bg-blue-500 sm:py-2 py-1  sm:px-5 px-3  rounded-md text-white z-[100] absolute sm:top-3 top-2 right-6 '>Logout</button>)}
        {!shouldhideSidebar && (
          <button ref={barIcon}
            className="md:hidden absolute top-3 left-3 sm:text-2xl text-xl z-50"
            onClick={sideBarShow}
          >
            <i className="fa-solid fa-bars-staggered"></i>
          </button>
        )}


        <div className={shouldhideSidebar ? 'absolute left-0 w-[100%] top-0':'absolute lg:left-[18%] md:left-[23%] left-0 lg:w-[82%] md:w-[70%] w-[98%] top-17 sm:px-8 px-4'}>{children}</div>
       </div>
    </div>

  )
}

export default Layout




// import React from 'react'
// import { useLocation } from 'react-router-dom'

// const Layout = () => {
//   return (
    
//     <div className='w-full'>
//       <BrowserRouter>
//        <div className='w-full relative'>
//         <div className='lg:w-[25%] w-[30%] absolute top-0 left-0 border border-1 border-black h-[100vh]'>
//         <SideBar/>
//         </div>
//         <div className='absolute left-[30%] w-[70%] top-0'>
//         <Routes>
//         <Route path="/" element={<Direct/>}/>
//         <Route path="/signIn" element={<Login/>}/>
//         </Routes>
//         </div>
//        </div>
//       </BrowserRouter>
     
//     </div>

//   )
// }

// export default Layout

