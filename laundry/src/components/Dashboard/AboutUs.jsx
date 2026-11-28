import NavBar from "../NavBar";

export default function AboutUs(){
    return(
    <div className="px-5 h-auto w-screen max-w-[95%] place-self-center grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-4">
            <h2 className="text-2xl font-semibold">A Laundry Service You Can Trust!</h2>
            <p className="text-xl text-wrap ">We’re dedicated to providing top-quality laundry care with eco-friendly detergents, timely service, and secure handling. No more worrying about missing clothes or bad stains – we’ve got you covered!We’re dedicated to providing top-quality laundry care with eco-friendly detergents, timely service, and secure handling. No more worrying about missing clothes or bad stains – we’ve got you covered!</p>
            <button className="my-10 p-2 bg-orange-400 text-slate-100 rounded-lg h-auto w-35 border border-none">Get Started</button>       
        </div>
        <div className="py-auto w-full h-100 object-fill rounded-4xl shadow-lg bg-[url(https://i.ytimg.com/vi/zIgpxKLVIQU/maxresdefault.jpg)]"></div>
    </div>
    )
}
