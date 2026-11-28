import { useState, useEffect } from "react";

export default function VerticalNavbar() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return <div>{isMobile ? <Hamburger/> : <Navbar />}</div>;
}

function Navbar() {
  return (
    <nav className="p-1 w-60 h-dvh bg-slate-300 text-black flex justify-start text-center flex-col">
      <div className="p-8 mt-10 flex justify-center items-center flex-col">
        <img
          className="p-1 m-1 bg-cover rounded-full size-30"
          src="https://i.ytimg.com/vi/zIgpxKLVIQU/maxresdefault.jpg"
          alt="avatar"
        />
        <p className="text-md p-1">Sandeep K.</p>
      </div>
      <ul className="">
        {[
          "Dashboard Overview",
          "Ongoing Orders",
          "Order History",
          "Notifications",
          "Profile + Settings",
        ].map((route, id) => (
          <li key={id} className="w-auto whitespace-nowrap p-1 m-1 hover:underline">
            {route}
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Hamburger({handleHamburger}){
  const [clickHamburger,setClickHamburger] = useState(false)
  function handleHamburger(){
    setClickHamburger(()=> !clickHamburger)
  }

  return (
    <>
    {
    clickHamburger ? 
    <button className="z-10" onClick={handleHamburger}>
        <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-12 text-black"
        >
        <path
            fillRule="evenodd"
            d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z"
            clipRule="evenodd"
        />
        </svg>
    </button>
    :
      <ul className="w-fit f-auto z-100 p-1 m-1 bg-slate-100 rounded-lg sticky">
        {[
          "Dashboard Overview",
          "Ongoing Orders",
          "Order History",
          "Notifications",
          "Profile + Settings",
        ].map((route, id) => (
          <li key={id} className="w-auto whitespace-nowrap p-1 m-1 hover:underline">
            {route}
          </li>
        ))}
        <li onClick={handleHamburger} className="w-auto whitespace-nowrap p-1 m-1 hover:underline">
        🔙
        </li>
      </ul>
    }
    </>
  );
}













// export default function VerticalNavbar(){
    
//     return(
//         <div className="">
//             {
//             document.windowSize < "640px" ?
//             <Navbar/> :
//             <Hamburger/>
//             }
//         </div>
//     )
// }

// function Navbar(){
//     return(<nav className="p-1 w-50 h-dvh bg-slate-300 text-slate-50">
//         <div className="p-8 my-10 text-center">
//             <img className="p-1 m-1 bg-cover rounded-full size-30" src="https://i.ytimg.com/vi/zIgpxKLVIQU/maxresdefault.jpg" alt="avtar"/>
//             <p className="text-md">Sandeep K.</p>
//         </div>
//         <ul className="mp-10 text-center">
//             {["Dashboard Overview","Ongoing Orders","Order History","Notifications","Profile + Settings"].map((route,id)=>{
//                 <li key={id} className="min-w-auto text-nowrap p-1 m-1 hover:underline">
//                     {route}
//                 </li>
//             })}
//         </ul>
//     </nav>)
// }

// function Hamburger(){
//     return(<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-12">
//             <path fillRule="evenodd" d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
//         </svg>)
// }