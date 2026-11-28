import Logo from "./Logo";

export default function NavBar(){
    return(
    <div className="w-full h-18 bg-slate-100 flex justify-around">
        <Logo/>
        <NavBarRoute user={"user"}/>
    </div>)
}


export function NavBarRoute({user}){
    const isLogin = user;//false

    return(<nav>
    {<ol className="hidden flex-row place-items-center sm:flex">
        {["Home", "About Us", "Service", "Price", "Track Order", "Contect Us"]
        .map((route,id)=> 
        <li key={id} className="min-w-auto text-nowrap p-1 m-1 hover:underline">
            {route}
        </li>)}
        
        <li>
        {isLogin 
            ? <Avtar 
                imgUrl={"https://i.ytimg.com/vi/zIgpxKLVIQU/maxresdefault.jpg"} 
                altImg={"UserName"} 
                customStyle={"size-15 p-1 m-1 rounded-full"}
              /> 
            : <LoginSignin/> 
        }
        </li>
    </ol>
    }
    </nav>)
}

export function Avtar({imgUrl, altImg, customStyle}){

    return(<>
        <img 
            src={imgUrl}
            alt={altImg}
            className={customStyle}
        />
    </>)
}

export function LoginSignin(){

    return(<button className="px-4 py-2 m-1 h-auto w-auto bg-orange-400 font-medium text-slate-50 rounded-md">Login/Signin</button>)
}