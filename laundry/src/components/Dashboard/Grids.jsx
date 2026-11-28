
export default function Grids(){
    return(
    <div className="p-5 h-auto w-screen max-w-[95%]">
        <div className="my-10 text-center text-2xl font-semibold p-5">Loved and trusted by</div>
        <div className="h-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 place-items-center">
            <div className="w-45 h-60 flex justify-center items-center flex-col bg-slate-100">
                <img className="p-2 m-4 size-15 font-bold" src="https://img.icons8.com/ios/50/enter-2.png" alt="enter-2"/>
                <p className="text-center text-4xl">10,000+</p>
                <p className="p-1 text-center text-sm">Happy Customers</p>
            </div>
            <div className="w-45 h-60 flex justify-center items-center flex-col bg-slate-100">
                <img className="p-2 m-4 size-15 font-bold" src="https://img.icons8.com/ios/50/enter-2.png" alt="enter-2"/>
                <p className="text-center text-4xl">10,000+</p>
                <p className="p-1 text-center text-sm">Happy Customers</p>
            </div>
            <div className="w-45 h-60 flex justify-center items-center flex-col bg-slate-100">
                <img className="p-2 m-4 size-15 font-bold" src="https://img.icons8.com/ios/50/enter-2.png" alt="enter-2"/>
                <p className="text-center text-4xl">10,000+</p>
                <p className="p-1 text-center text-sm">Happy Customers</p>
            </div>
        </div>
    </div>
    )
}


