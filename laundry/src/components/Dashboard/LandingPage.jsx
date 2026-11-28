import NavBar from "../NavBar";
import AboutUs from "./AboutUs";
import FAQ from "./FAQ";
import Feedbacks from "./Feedbacks";
import Footer from "./Footer";
import Grids from "./Grids";
import OurService from "./OurService";
import Steps from "./Steps";

export default function LandingPage(){
    return(<>
    <NavBar/>
    <Introduction/>
    <AboutUs/>
    <OurService/>
    <Steps/>
    <Grids/>
    <Feedbacks/>
    <FAQ/>
    <Footer/>
    </>)
}

function Introduction(){
    return(
    <main className="min-h-fit h-screen w-screen max-h-screen min-w-fit max-w-full flex justify-center items-center flex-col">
        <div className="space-y-20 h-70 sm:h-auto text-center text-black bg-slate-300">
            <h1 className="text-3x sm:text-5xl font-semibold">YOUR LUNDRY,OUR CARE - FAST, FRESH, HUSSLE FREE </h1>
            <h1 className="text-xl">Schedule your wash, track your order,and receive your order, fresh cloths at your door steps
            </h1>
        </div>

        <button className="my-10 p-2 mx-6 bg-orange-400 text-slate-100 rounded-lg h-auto w-35 border border-none">Get Started</button>       
        
        <div className="my-10 grid grid-cols-1 sm:grid-cols-3 divide-x-1 gap-2 bg-green-300 min-w-fit w-2/3 max-w-2/3 h-auto sm:text-center">
            <section className="p-2 m-2 text-black flex">
                <p className=" text-3xl">🐻‍❄️</p>
                <p className="place-items-baseline text-wrap ">Eco-friendly Detergents</p>
            </section>
            <section className="p-2 m-2 text-black flex">
                <p className=" text-3xl">🐻‍❄️</p>
                <p className="place-items-baseline text-wrap ">Eco-friendly Detergents</p>
            </section>
            <section className="p-2 m-2 text-black flex">
                <p className=" text-3xl">🐻‍❄️</p>
                <p className="place-items-baseline text-wrap ">Eco-friendly Detergents</p>
            </section>
        </div>
    </main>
    )
}