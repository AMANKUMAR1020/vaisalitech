
export default function Steps(){
    return(
    <div className="p-5 h-auto w-screen max-w-[95%]">
        <div className="my-10 text-center text-2xl font-semibold p-5">Laundry Made Simple in 4 Easy Steps!</div>
        <div className="h-auto relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 place-items-center">
            <div className="w-45 h-60 flex justify-center items-center flex-col bg-slate-100">
                <p className="size-15 text-center py-3 rounded-full text-3xl bg-slate-300">1</p>
                <p className="p-2 w-full text-center text-sm">Sign Up & Choose Your Service</p>
                <img className="p-2 size-15 font-bold" src="https://img.icons8.com/ios/50/enter-2.png" alt="enter-2"/>
            </div>
            <img className="absolute top-55 left-50 size-15 rotate-90 sm:top-10 sm:left-70 sm:rotate-0 sm:size-25 z-0 overflow-hidden" src="https://img.icons8.com/puffy/32/long-arrow-right.png" alt="long-arrow-right"/>

            <div className="w-45 h-60 flex justify-center items-center flex-col bg-slate-100">
                <p className="size-15 text-center py-3 rounded-full text-3xl bg-slate-300">1</p>
                <p className="p-2 w-full text-center text-sm">Sign Up & Choose Your Service</p>
                <img className="p-2 size-15 font-bold" src="https://img.icons8.com/ios/50/truck--v1.png" alt="truck--v1"/>
            </div>
            <img className="absolute top-120 left-50 size-15 rotate-90 sm:top-10 sm:left-160 sm:rotate-0 sm:size-25 z-0 overflow-hidden" src="https://img.icons8.com/puffy/32/long-arrow-right.png" alt="long-arrow-right"/>

            <div className="w-45 h-60 flex justify-center items-center flex-col bg-slate-100">
                <p className="size-15 text-center py-3 rounded-full text-3xl bg-slate-300">1</p>
                <p className="p-2 w-full text-center text-sm">Sign Up & Choose Your Service</p>
                <img className="p-2 size-15 font-bold" src="https://img.icons8.com/ios/50/hanger.png" alt="hanger"/>
            </div>
            <img className="absolute top-185 left-50 size-15 rotate-90 sm:top-10 sm:left-250 sm:rotate-0 sm:size-25 z-0 overflow-hidden" src="https://img.icons8.com/puffy/32/long-arrow-right.png" alt="long-arrow-right"/>

            <div className="w-45 h-60 flex justify-center items-center flex-col bg-slate-100">
                <p className="size-15 text-center py-3 rounded-full text-3xl bg-slate-300">1</p>
                <p className="p-2 w-full text-center text-sm">Sign Up & Choose Your Service</p>
                <img className="p-2 size-15 font-bold" src="https://icons8.com/icon/113116/open-door" alt="enter-2"/>
            </div>
        </div>
    </div>
    )
}


