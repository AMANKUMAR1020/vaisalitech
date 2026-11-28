import NavBar from "../NavBar";

export default function DashboardPlans(){
    return(
        <>
            <NavBar/>
            <Grids/>
            <LargeImage/>
            <Plans/>
            <AddtionalInfo/>
        </>
    )
}

function Grids(){
    const isPremium = true;
    return(<main className="min-h-fit h-screen w-screen max-h-screen min-w-fit max-w-full">
            <div className="py-20 h-70 sm:h-auto text-center text-black bg-slate-300">
                <h1 className="text-3xl font-normal">Comprehensive Laundry & Cleaning Services – Because Your Clothes Deserve the Best! </h1>
            </div>

            <div className="p-3 m-3 my-10 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-2">
                <section className="p-2 m-2 h-auto w-full max-w-fit text-black bg-slate-200 text-center relative">
                    {isPremium && <div className="absolute -top-7 -right-5"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-18 rotate-45 text-yellow-300 ">
                    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" /></svg></div>}
                    
                    <div className="w-full p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-20 place-self-center">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m20.893 13.393-1.135-1.135a2.252 2.252 0 0 1-.421-.585l-1.08-2.16a.414.414 0 0 0-.663-.107.827.827 0 0 1-.812.21l-1.273-.363a.89.89 0 0 0-.738 1.595l.587.39c.59.395.674 1.23.172 1.732l-.2.2c-.212.212-.33.498-.33.796v.41c0 .409-.11.809-.32 1.158l-1.315 2.191a2.11 2.11 0 0 1-1.81 1.025 1.055 1.055 0 0 1-1.055-1.055v-1.172c0-.92-.56-1.747-1.414-2.089l-.655-.261a2.25 2.25 0 0 1-1.383-2.46l.007-.042a2.25 2.25 0 0 1 .29-.787l.09-.15a2.25 2.25 0 0 1 2.37-1.048l1.178.236a1.125 1.125 0 0 0 1.302-.795l.208-.73a1.125 1.125 0 0 0-.578-1.315l-.665-.332-.091.091a2.25 2.25 0 0 1-1.591.659h-.18c-.249 0-.487.1-.662.274a.931.931 0 0 1-1.458-1.137l1.411-2.353a2.25 2.25 0 0 0 .286-.76m11.928 9.869A9 9 0 0 0 8.965 3.525m11.928 9.868A9 9 0 1 1 8.965 3.525" />
                        </svg>
                    </div>
                    <p className="text-xl font-medium">Dry Cleaning</p>
                    <ol className="list-inside text-sm py-2 space-y-1">
                        <li className="list-disc">Best for delicate fabrics & formal wear</li>
                        <li className="list-disc">Process: Gentle Clean → Stain</li>
                        <li className="list-disc">Removal → Pressing → Delivery</li>
                        <li className="list-disc">₹60 per piece</li>
                    </ol>
                    <button className="p-1 m-2 h-10 w-25 rounded-lg bg-orange-400 border-none shadow-2xl"> Add to Cart</button>
                </section>
                <section className="p-2 m-2 h-auto w-full max-w-fit text-black bg-slate-200 text-center">
                    <div className="w-full p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-20 place-self-center">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m20.893 13.393-1.135-1.135a2.252 2.252 0 0 1-.421-.585l-1.08-2.16a.414.414 0 0 0-.663-.107.827.827 0 0 1-.812.21l-1.273-.363a.89.89 0 0 0-.738 1.595l.587.39c.59.395.674 1.23.172 1.732l-.2.2c-.212.212-.33.498-.33.796v.41c0 .409-.11.809-.32 1.158l-1.315 2.191a2.11 2.11 0 0 1-1.81 1.025 1.055 1.055 0 0 1-1.055-1.055v-1.172c0-.92-.56-1.747-1.414-2.089l-.655-.261a2.25 2.25 0 0 1-1.383-2.46l.007-.042a2.25 2.25 0 0 1 .29-.787l.09-.15a2.25 2.25 0 0 1 2.37-1.048l1.178.236a1.125 1.125 0 0 0 1.302-.795l.208-.73a1.125 1.125 0 0 0-.578-1.315l-.665-.332-.091.091a2.25 2.25 0 0 1-1.591.659h-.18c-.249 0-.487.1-.662.274a.931.931 0 0 1-1.458-1.137l1.411-2.353a2.25 2.25 0 0 0 .286-.76m11.928 9.869A9 9 0 0 0 8.965 3.525m11.928 9.868A9 9 0 1 1 8.965 3.525" />
                        </svg>
                    </div>
                    <p className="text-xl font-medium">Dry Cleaning</p>
                    <ol className="list-inside text-sm py-2 space-y-1">
                        <li className="list-disc">Best for delicate fabrics & formal wear</li>
                        <li className="list-disc">Process: Gentle Clean → Stain</li>
                        <li className="list-disc">Removal → Pressing → Delivery</li>
                        <li className="list-disc">₹60 per piece</li>
                    </ol>
                    <button className="p-1 m-2 h-10 w-25 rounded-lg bg-orange-400 border-none shadow-2xl"> Add to Cart</button>
                </section>
                <section className="p-2 m-2 h-auto w-full max-w-fit text-black bg-slate-200 text-center">
                    <div className="w-full p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-20 place-self-center">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m20.893 13.393-1.135-1.135a2.252 2.252 0 0 1-.421-.585l-1.08-2.16a.414.414 0 0 0-.663-.107.827.827 0 0 1-.812.21l-1.273-.363a.89.89 0 0 0-.738 1.595l.587.39c.59.395.674 1.23.172 1.732l-.2.2c-.212.212-.33.498-.33.796v.41c0 .409-.11.809-.32 1.158l-1.315 2.191a2.11 2.11 0 0 1-1.81 1.025 1.055 1.055 0 0 1-1.055-1.055v-1.172c0-.92-.56-1.747-1.414-2.089l-.655-.261a2.25 2.25 0 0 1-1.383-2.46l.007-.042a2.25 2.25 0 0 1 .29-.787l.09-.15a2.25 2.25 0 0 1 2.37-1.048l1.178.236a1.125 1.125 0 0 0 1.302-.795l.208-.73a1.125 1.125 0 0 0-.578-1.315l-.665-.332-.091.091a2.25 2.25 0 0 1-1.591.659h-.18c-.249 0-.487.1-.662.274a.931.931 0 0 1-1.458-1.137l1.411-2.353a2.25 2.25 0 0 0 .286-.76m11.928 9.869A9 9 0 0 0 8.965 3.525m11.928 9.868A9 9 0 1 1 8.965 3.525" />
                        </svg>
                    </div>
                    <p className="text-xl font-medium">Dry Cleaning</p>
                    <ol className="list-inside text-sm py-2 space-y-1">
                        <li className="list-disc">Best for delicate fabrics & formal wear</li>
                        <li className="list-disc">Process: Gentle Clean → Stain</li>
                        <li className="list-disc">Removal → Pressing → Delivery</li>
                        <li className="list-disc">₹60 per piece</li>
                    </ol>
                    <button className="p-1 m-2 h-10 w-25 rounded-lg bg-orange-400 border-none shadow-2xl"> Add to Cart</button>
                </section>
                <section className="p-2 m-2 h-auto w-full max-w-fit text-black bg-slate-200 text-center">
                    <div className="w-full p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-20 place-self-center">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m20.893 13.393-1.135-1.135a2.252 2.252 0 0 1-.421-.585l-1.08-2.16a.414.414 0 0 0-.663-.107.827.827 0 0 1-.812.21l-1.273-.363a.89.89 0 0 0-.738 1.595l.587.39c.59.395.674 1.23.172 1.732l-.2.2c-.212.212-.33.498-.33.796v.41c0 .409-.11.809-.32 1.158l-1.315 2.191a2.11 2.11 0 0 1-1.81 1.025 1.055 1.055 0 0 1-1.055-1.055v-1.172c0-.92-.56-1.747-1.414-2.089l-.655-.261a2.25 2.25 0 0 1-1.383-2.46l.007-.042a2.25 2.25 0 0 1 .29-.787l.09-.15a2.25 2.25 0 0 1 2.37-1.048l1.178.236a1.125 1.125 0 0 0 1.302-.795l.208-.73a1.125 1.125 0 0 0-.578-1.315l-.665-.332-.091.091a2.25 2.25 0 0 1-1.591.659h-.18c-.249 0-.487.1-.662.274a.931.931 0 0 1-1.458-1.137l1.411-2.353a2.25 2.25 0 0 0 .286-.76m11.928 9.869A9 9 0 0 0 8.965 3.525m11.928 9.868A9 9 0 1 1 8.965 3.525" />
                        </svg>
                    </div>
                    <p className="text-xl font-medium">Dry Cleaning</p>
                    <ol className="list-inside text-sm py-2 space-y-1">
                        <li className="list-disc">Best for delicate fabrics & formal wear</li>
                        <li className="list-disc">Process: Gentle Clean → Stain</li>
                        <li className="list-disc">Removal → Pressing → Delivery</li>
                        <li className="list-disc">₹60 per piece</li>
                    </ol>
                    <button className="p-1 m-2 h-10 w-25 rounded-lg bg-orange-400 border-none shadow-2xl"> Add to Cart</button>
                </section>
                <section className="p-2 m-2 h-auto w-full max-w-fit text-black bg-slate-200 text-center">
                    <div className="w-full p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-20 place-self-center">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m20.893 13.393-1.135-1.135a2.252 2.252 0 0 1-.421-.585l-1.08-2.16a.414.414 0 0 0-.663-.107.827.827 0 0 1-.812.21l-1.273-.363a.89.89 0 0 0-.738 1.595l.587.39c.59.395.674 1.23.172 1.732l-.2.2c-.212.212-.33.498-.33.796v.41c0 .409-.11.809-.32 1.158l-1.315 2.191a2.11 2.11 0 0 1-1.81 1.025 1.055 1.055 0 0 1-1.055-1.055v-1.172c0-.92-.56-1.747-1.414-2.089l-.655-.261a2.25 2.25 0 0 1-1.383-2.46l.007-.042a2.25 2.25 0 0 1 .29-.787l.09-.15a2.25 2.25 0 0 1 2.37-1.048l1.178.236a1.125 1.125 0 0 0 1.302-.795l.208-.73a1.125 1.125 0 0 0-.578-1.315l-.665-.332-.091.091a2.25 2.25 0 0 1-1.591.659h-.18c-.249 0-.487.1-.662.274a.931.931 0 0 1-1.458-1.137l1.411-2.353a2.25 2.25 0 0 0 .286-.76m11.928 9.869A9 9 0 0 0 8.965 3.525m11.928 9.868A9 9 0 1 1 8.965 3.525" />
                        </svg>
                    </div>
                    <p className="text-xl font-medium">Dry Cleaning</p>
                    <ol className="list-inside text-sm py-2 space-y-1">
                        <li className="list-disc">Best for delicate fabrics & formal wear</li>
                        <li className="list-disc">Process: Gentle Clean → Stain</li>
                        <li className="list-disc">Removal → Pressing → Delivery</li>
                        <li className="list-disc">₹60 per piece</li>
                    </ol>
                    <button className="p-1 m-2 h-10 w-25 rounded-lg bg-orange-400 border-none shadow-2xl"> Add to Cart</button>
                </section>
                <section className="p-2 m-2 h-auto w-full max-w-fit text-black bg-slate-200 text-center">
                    <div className="w-full p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-20 place-self-center">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m20.893 13.393-1.135-1.135a2.252 2.252 0 0 1-.421-.585l-1.08-2.16a.414.414 0 0 0-.663-.107.827.827 0 0 1-.812.21l-1.273-.363a.89.89 0 0 0-.738 1.595l.587.39c.59.395.674 1.23.172 1.732l-.2.2c-.212.212-.33.498-.33.796v.41c0 .409-.11.809-.32 1.158l-1.315 2.191a2.11 2.11 0 0 1-1.81 1.025 1.055 1.055 0 0 1-1.055-1.055v-1.172c0-.92-.56-1.747-1.414-2.089l-.655-.261a2.25 2.25 0 0 1-1.383-2.46l.007-.042a2.25 2.25 0 0 1 .29-.787l.09-.15a2.25 2.25 0 0 1 2.37-1.048l1.178.236a1.125 1.125 0 0 0 1.302-.795l.208-.73a1.125 1.125 0 0 0-.578-1.315l-.665-.332-.091.091a2.25 2.25 0 0 1-1.591.659h-.18c-.249 0-.487.1-.662.274a.931.931 0 0 1-1.458-1.137l1.411-2.353a2.25 2.25 0 0 0 .286-.76m11.928 9.869A9 9 0 0 0 8.965 3.525m11.928 9.868A9 9 0 1 1 8.965 3.525" />
                        </svg>
                    </div>
                    <p className="text-xl font-medium">Dry Cleaning</p>
                    <ol className="list-inside text-sm py-2 space-y-1">
                        <li className="list-disc">Best for delicate fabrics & formal wear</li>
                        <li className="list-disc">Process: Gentle Clean → Stain</li>
                        <li className="list-disc">Removal → Pressing → Delivery</li>
                        <li className="list-disc">₹60 per piece</li>
                    </ol>
                    <button className="p-1 m-2 h-10 w-25 rounded-lg bg-orange-400 border-none shadow-2xl"> Add to Cart</button>
                </section>
                <section className="p-2 m-2 h-auto w-full max-w-fit text-black bg-slate-200 text-center">
                    <div className="w-full p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-20 place-self-center">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m20.893 13.393-1.135-1.135a2.252 2.252 0 0 1-.421-.585l-1.08-2.16a.414.414 0 0 0-.663-.107.827.827 0 0 1-.812.21l-1.273-.363a.89.89 0 0 0-.738 1.595l.587.39c.59.395.674 1.23.172 1.732l-.2.2c-.212.212-.33.498-.33.796v.41c0 .409-.11.809-.32 1.158l-1.315 2.191a2.11 2.11 0 0 1-1.81 1.025 1.055 1.055 0 0 1-1.055-1.055v-1.172c0-.92-.56-1.747-1.414-2.089l-.655-.261a2.25 2.25 0 0 1-1.383-2.46l.007-.042a2.25 2.25 0 0 1 .29-.787l.09-.15a2.25 2.25 0 0 1 2.37-1.048l1.178.236a1.125 1.125 0 0 0 1.302-.795l.208-.73a1.125 1.125 0 0 0-.578-1.315l-.665-.332-.091.091a2.25 2.25 0 0 1-1.591.659h-.18c-.249 0-.487.1-.662.274a.931.931 0 0 1-1.458-1.137l1.411-2.353a2.25 2.25 0 0 0 .286-.76m11.928 9.869A9 9 0 0 0 8.965 3.525m11.928 9.868A9 9 0 1 1 8.965 3.525" />
                        </svg>
                    </div>
                    <p className="text-xl font-medium">Dry Cleaning</p>
                    <ol className="list-inside text-sm py-2 space-y-1">
                        <li className="list-disc">Best for delicate fabrics & formal wear</li>
                        <li className="list-disc">Process: Gentle Clean → Stain</li>
                        <li className="list-disc">Removal → Pressing → Delivery</li>
                        <li className="list-disc">₹60 per piece</li>
                    </ol>
                    <button className="p-1 m-2 h-10 w-25 rounded-lg bg-orange-400 border-none shadow-2xl"> Add to Cart</button>
                </section>
                <section className="p-2 m-2 h-auto w-full max-w-fit text-black bg-slate-200 text-center">
                    <div className="w-full p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-20 place-self-center">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m20.893 13.393-1.135-1.135a2.252 2.252 0 0 1-.421-.585l-1.08-2.16a.414.414 0 0 0-.663-.107.827.827 0 0 1-.812.21l-1.273-.363a.89.89 0 0 0-.738 1.595l.587.39c.59.395.674 1.23.172 1.732l-.2.2c-.212.212-.33.498-.33.796v.41c0 .409-.11.809-.32 1.158l-1.315 2.191a2.11 2.11 0 0 1-1.81 1.025 1.055 1.055 0 0 1-1.055-1.055v-1.172c0-.92-.56-1.747-1.414-2.089l-.655-.261a2.25 2.25 0 0 1-1.383-2.46l.007-.042a2.25 2.25 0 0 1 .29-.787l.09-.15a2.25 2.25 0 0 1 2.37-1.048l1.178.236a1.125 1.125 0 0 0 1.302-.795l.208-.73a1.125 1.125 0 0 0-.578-1.315l-.665-.332-.091.091a2.25 2.25 0 0 1-1.591.659h-.18c-.249 0-.487.1-.662.274a.931.931 0 0 1-1.458-1.137l1.411-2.353a2.25 2.25 0 0 0 .286-.76m11.928 9.869A9 9 0 0 0 8.965 3.525m11.928 9.868A9 9 0 1 1 8.965 3.525" />
                        </svg>
                    </div>
                    <p className="text-xl font-medium">Dry Cleaning</p>
                    <ol className="list-inside text-sm py-2 space-y-1">
                        <li className="list-disc">Best for delicate fabrics & formal wear</li>
                        <li className="list-disc">Process: Gentle Clean → Stain</li>
                        <li className="list-disc">Removal → Pressing → Delivery</li>
                        <li className="list-disc">₹60 per piece</li>
                    </ol>
                    <button className="p-1 m-2 h-10 w-25 rounded-lg bg-orange-400 border-none shadow-2xl"> Add to Cart</button>
                </section>
                <section className="p-2 m-2 h-auto text-black bg-slate-200 text-center">
                    <div className="w-full p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-20 place-self-center">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m20.893 13.393-1.135-1.135a2.252 2.252 0 0 1-.421-.585l-1.08-2.16a.414.414 0 0 0-.663-.107.827.827 0 0 1-.812.21l-1.273-.363a.89.89 0 0 0-.738 1.595l.587.39c.59.395.674 1.23.172 1.732l-.2.2c-.212.212-.33.498-.33.796v.41c0 .409-.11.809-.32 1.158l-1.315 2.191a2.11 2.11 0 0 1-1.81 1.025 1.055 1.055 0 0 1-1.055-1.055v-1.172c0-.92-.56-1.747-1.414-2.089l-.655-.261a2.25 2.25 0 0 1-1.383-2.46l.007-.042a2.25 2.25 0 0 1 .29-.787l.09-.15a2.25 2.25 0 0 1 2.37-1.048l1.178.236a1.125 1.125 0 0 0 1.302-.795l.208-.73a1.125 1.125 0 0 0-.578-1.315l-.665-.332-.091.091a2.25 2.25 0 0 1-1.591.659h-.18c-.249 0-.487.1-.662.274a.931.931 0 0 1-1.458-1.137l1.411-2.353a2.25 2.25 0 0 0 .286-.76m11.928 9.869A9 9 0 0 0 8.965 3.525m11.928 9.868A9 9 0 1 1 8.965 3.525" />
                        </svg>
                    </div>
                    <p className="text-xl font-medium">Dry Cleaning</p>
                    <ol className="list-inside text-sm py-2 space-y-1">
                        <li className="list-disc">Best for delicate fabrics & formal wear</li>
                        <li className="list-disc">Process: Gentle Clean → Stain</li>
                        <li className="list-disc">Removal → Pressing → Delivery</li>
                        <li className="list-disc">₹60 per piece</li>
                    </ol>
                    <button className="p-1 m-2 h-10 w-25 rounded-lg bg-orange-400 border-none shadow-2xl"> Add to Cart</button>
                </section>

            </div>
            </main>
)
}

// function LargeImage(){
//     return(
//         <div className="min-h-fit h-screen w-screen max-h-screen min-w-fit max-w-full">
            
//             <div className="my-5 py-10 text-center space-y-3 sm:relative">
//                 <div className="text-sm sm:top-1/2 sm:left-1/2">
//                     <img className="m-1 p-1 size-90 bg-cover rounded-full hidden sm:flex" src="https://i.ytimg.com/vi/zIgpxKLVIQU/maxresdefault.jpg"/>
//                 </div>
//                 <div className="text-sm sm:top-1 sm:left-1/2">
//                     <p className="font-normal">📍 1. Live Order Tracking</p>
//                     <p className="text-xs">🔹 Track your laundry in real-time from pickup to delivery.</p>
//                     <p className="text-xs">🔹 Get instant notifications on order status updates.</p>
//                 </div>
//                 <div className="text-sm sm:top-10 sm:right-1">
//                     <p className="font-normal">📍 1. Live Order Tracking</p>
//                     <p className="text-xs">🔹 Track your laundry in real-time from pickup to delivery.</p>
//                     <p className="text-xs">🔹 Get instant notifications on order status updates.</p>
//                 </div>
//                 <div className="text-sm sm:top-40 sm:right-1">
//                     <p className="font-normal">📍 1. Live Order Tracking</p>
//                     <p className="text-xs">🔹 Track your laundry in real-time from pickup to delivery.</p>
//                     <p className="text-xs">🔹 Get instant notifications on order status updates.</p>
//                 </div>
//                 <div className="text-sm sm:buttom-1 sm:left-1/2">
//                     <p className="font-normal">📍 1. Live Order Tracking</p>
//                     <p className="text-xs">🔹 Track your laundry in real-time from pickup to delivery.</p>
//                     <p className="text-xs">🔹 Get instant notifications on order status updates.</p>
//                 </div>
//                 <div className="text-sm sm:top-40 sm:left-1">
//                     <p className="font-normal">📍 1. Live Order Tracking</p>
//                     <p className="text-xs">🔹 Track your laundry in real-time from pickup to delivery.</p>
//                     <p className="text-xs">🔹 Get instant notifications on order status updates.</p>
//                 </div>
//                 <div className="text-sm sm:top-10 sm:left-1">
//                     <p className="font-normal">📍 1. Live Order Tracking</p>
//                     <p className="text-xs">🔹 Track your laundry in real-time from pickup to delivery.</p>
//                     <p className="text-xs">🔹 Get instant notifications on order status updates.</p>
//                 </div>
//             </div>
//         </div>
//     )
// }

function LargeImage() {
    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4 my-10 rounded-4xl bg-slate-300">
            <div className="relative hidden md:flex items-center justify-center w-[30rem] h-[30rem]">
                <img
                    className="absolute w-100 h-100 rounded-full object-cover"
                    src="https://i.ytimg.com/vi/zIgpxKLVIQU/maxresdefault.jpg"
                    alt="Laundry Process"
                />

                <div className="absolute w-40 text-center text-xs font-normal text-gray-800" style={{ transform: "rotate(0deg) translate(22rem) rotate(0deg)" }}>
                    <p className="font-semibold">📍 Live Order Tracking</p>
                    <p>🔹 Track your laundry in real-time from pickup to delivery.</p>
                    <p>🔹 Get instant notifications on order status updates.</p>
                </div>
                <div className="absolute w-40 text-center text-xs font-normal text-gray-800" style={{ transform: "rotate(60deg) translate(22rem) rotate(-60deg)" }}>
                    <p className="font-semibold">📍 Live Order Tracking</p>
                    <p>🔹 Track your laundry in real-time from pickup to delivery.</p>
                    <p>🔹 Get instant notifications on order status updates.</p>
                </div>
                <div className="absolute w-40 text-center text-xs font-normal text-gray-800" style={{ transform: "rotate(120deg) translate(22rem) rotate(-120deg)" }}>
                    <p className="font-semibold">📍 Live Order Tracking</p>
                    <p>🔹 Track your laundry in real-time from pickup to delivery.</p>
                    <p>🔹 Get instant notifications on order status updates.</p>
                </div>
                <div className="absolute w-40 text-center text-xs font-normal text-gray-800" style={{ transform: "rotate(180deg) translate(22rem) rotate(-180deg)" }}>
                    <p className="font-semibold">📍 Live Order Tracking</p>
                    <p>🔹 Track your laundry in real-time from pickup to delivery.</p>
                    <p>🔹 Get instant notifications on order status updates.</p>
                </div>
                <div className="absolute w-40 text-center text-xs font-normal text-gray-800" style={{ transform: "rotate(240deg) translate(22rem) rotate(-240deg)" }}>
                    <p className="font-semibold">📍 Live Order Tracking</p>
                    <p>🔹 Track your laundry in real-time from pickup to delivery.</p>
                    <p>🔹 Get instant notifications on order status updates.</p>
                </div>
                <div className="absolute w-40 text-center text-xs font-normal text-gray-800" style={{ transform: "rotate(300deg) translate(22rem) rotate(-300deg)" }}>
                    <p className="font-semibold">📍 Live Order Tracking</p>
                    <p>🔹 Track your laundry in real-time from pickup to delivery.</p>
                    <p>🔹 Get instant notifications on order status updates.</p>
                </div>
            </div>

            {/* Mobile: horizontal row */}
            <div className="md:hidden space-y-6">
                <div className="min-w-[250px] text-xs font-normal text-gray-800 border p-4 rounded-md bg-white shadow">
                    <p className="font-semibold">📍 Live Order Tracking</p>
                    <p>🔹 Track your laundry in real-time from pickup to delivery.</p>
                    <p>🔹 Get instant notifications on order status updates.</p>
                </div>
                <div className="min-w-[250px] text-xs font-normal text-gray-800 border p-4 rounded-md bg-white shadow">
                    <p className="font-semibold">📍 Live Order Tracking</p>
                    <p>🔹 Track your laundry in real-time from pickup to delivery.</p>
                    <p>🔹 Get instant notifications on order status updates.</p>
                </div>
                <div className="min-w-[250px] text-xs font-normal text-gray-800 border p-4 rounded-md bg-white shadow">
                    <p className="font-semibold">📍 Live Order Tracking</p>
                    <p>🔹 Track your laundry in real-time from pickup to delivery.</p>
                    <p>🔹 Get instant notifications on order status updates.</p>
                </div>
                <div className="min-w-[250px] text-xs font-normal text-gray-800 border p-4 rounded-md bg-white shadow">
                    <p className="font-semibold">📍 Live Order Tracking</p>
                    <p>🔹 Track your laundry in real-time from pickup to delivery.</p>
                    <p>🔹 Get instant notifications on order status updates.</p>
                </div>
                <div className="min-w-[250px] text-xs font-normal text-gray-800 border p-4 rounded-md bg-white shadow">
                    <p className="font-semibold">📍 Live Order Tracking</p>
                    <p>🔹 Track your laundry in real-time from pickup to delivery.</p>
                    <p>🔹 Get instant notifications on order status updates.</p>
                </div>
                <div className="min-w-[250px] text-xs font-normal text-gray-800 border p-4 rounded-md bg-white shadow">
                    <p className="font-semibold">📍 Live Order Tracking</p>
                    <p>🔹 Track your laundry in real-time from pickup to delivery.</p>
                    <p>🔹 Get instant notifications on order status updates.</p>
                </div>
            </div>
        </div>
    );
}


// function Plans(){
//     return(
//         <div className="min-h-fit h-screen w-screen max-h-screen min-w-fit max-w-full">
//             <div className="py-20 h-70 sm:h-auto text-center text-black bg-slate-300">
//                 <h1 className="text-3xl font-normal"> Hassle-Free Laundry, Every Month! </h1>
//             </div>
//             <div className="w-full bg-amber-200 flex justify-center">
//                 <div className="  mx-2 my-10 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-2">
//                     <section className="p-2 m-2 space-y-5 h-auto w-full max-w-100 text-black rounded-md bg-slate-200 text-center border-none shadow-2xl shadow-slate-400/40">
//                         <div className="text-3xl font-semibold">Basic Plan</div>
//                         <div className="text-md font-light">₹999/month</div>

//                         <ul className="px-2 text-sm py-2 space-y-3 text-start">
//                             <li className="">✅ 4 Wash & Fold services (up to 6 kg per wash)</li>
//                             <li className="">✅ Free pickup & delivery</li>
//                             <li className="">✅ 10% discount on additional orders </li>
//                             <li className=""> Live order trackingRemoval Pressing Delivery</li>
//                         </ul>
//                         <button className="mt-10 px-4 py-2 m-2 h-10 w-auto rounded-lg bg-orange-400 border-none"> Subsribe Now</button>
//                     </section>
//                     <section className="p-2 m-2 space-y-5 h-auto w-full max-w-100 text-black rounded-md bg-slate-200 text-center border-none shadow-2xl shadow-slate-400/40">
//                         <div className="text-3xl font-semibold">Basic Plan</div>
//                         <div className="text-md font-light">₹999/month</div>

//                         <ul className="px-2 text-sm py-2 space-y-3 text-start">
//                             <li className="">✅ 4 Wash & Fold services (up to 6 kg per wash)</li>
//                             <li className="">✅ Free pickup & delivery</li>
//                             <li className="">✅ 10% discount on additional orders </li>
//                             <li className=""> Live order trackingRemoval Pressing Delivery</li>
//                         </ul>
//                         <button className="mt-10 px-4 py-2 m-2 h-10 w-auto rounded-lg bg-orange-400 border-none"> Subsribe Now</button>
//                     </section>
//                     <section className="p-2 m-2 space-y-5 h-auto w-full max-w-100 text-black rounded-md bg-slate-200 text-center border-none shadow-2xl shadow-slate-400/40">
//                         <div className="text-3xl font-semibold">Basic Plan</div>
//                         <div className="text-md font-light">₹999/month</div>

//                         <ul className="px-2 text-sm py-2 space-y-3 text-start">
//                             <li className="">✅ 4 Wash & Fold services (up to 6 kg per wash)</li>
//                             <li className="">✅ Free pickup & delivery</li>
//                             <li className="">✅ 10% discount on additional orders </li>
//                             <li className=""> Live order trackingRemoval Pressing Delivery</li>
//                         </ul>
//                         <button className="mt-10 px-4 py-2 m-2 h-10 w-auto rounded-lg bg-orange-400 border-none"> Subsribe Now</button>
//                     </section>
//                 </div>
//             </div>
//         </div>
//     )
// };

function Plans(){
    return(
        <div className="min-h-fit h-screen w-screen max-h-screen min-w-fit max-w-full">
            <div className="py-20 h-70 sm:h-auto text-center text-black">
                <h1 className="text-3xl font-normal"> Hassle-Free Laundry, Every Month! </h1>
            </div>
            <div className="w-full flex justify-center">
            <div className="mx-2 my-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[...Array(3)].map((_, index) => (
                <section
                    key={index}
                    className="p-4 space-y-5 w-full text-black rounded-md bg-slate-200 text-center shadow-xl shadow-slate-400/40"
                >
                    <h2 className="text-3xl font-semibold">Basic Plan</h2>
                    <p className="text-md font-light">₹999/month</p>

                    <ul className="px-2 text-sm space-y-3 text-left">
                    <li>✅ 4 Wash & Fold services (up to 6 kg per wash)</li>
                    <li>✅ Free pickup & delivery</li>
                    <li>✅ 10% discount on additional orders</li>
                    <li>✅ Live order tracking, removal, pressing, delivery</li>
                    </ul>

                    <button className="mt-6 px-4 py-2 rounded-lg bg-orange-400 hover:bg-orange-500 transition-colors">
                    Subscribe Now
                    </button>
                </section>
                ))}
            </div>
            </div>
        </div>
    )
};

function AddtionalInfo(){
    return(
    <div className="h-fit w-full">
        <h3 className="p-5 mb-1 text-2xl font-semibold">💎 Exclusive Benefits for Subscribers</h3>
        <div className="p-5 m-5 text-md">
            <p>🚀 Skip the Queue – Get your laundry done faster!</p>
            <p>🌱 Eco-Friendly Option – Choose sustainable detergents.</p>
            <p>💰 Loyalty Points – Earn points & redeem for free services!</p>
        </div>
    </div>
    )
}
