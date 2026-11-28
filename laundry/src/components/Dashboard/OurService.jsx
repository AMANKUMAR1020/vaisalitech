import NavBar from "../NavBar";

export default function OurService(){
    return(
    <div className="p-5 h-auto w-screen max-w-[95%]">
        <div className="my-10 text-center text-2xl font-semibold p-5">Our Services</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 place-items-center">
            <div className="w-50 h-60 sm:w-60 object-colver rounded-xl shadow-lg place-content-end-safe bg-[url(https://i.ytimg.com/vi/zIgpxKLVIQU/maxresdefault.jpg)]">
                <p className="w-full text-center underline text-white">Regular Wash & Fold</p>
                <p className="p-2 w-full text-center text-sm text-white">Regular Wash & Fold</p>
            </div>
            <div className="w-50 h-60 sm:w-60 object-colver rounded-xl shadow-lg place-content-end-safe bg-[url(https://i.ytimg.com/vi/zIgpxKLVIQU/maxresdefault.jpg)]">
                <p className="w-full text-center underline text-white">Regular Wash & Fold</p>
                <p className="p-2 w-full text-center text-sm text-white">Regular WaafnaklwfnalksskfnalkdgnlKNSLKSsh & Fold</p>
            </div>
            <div className="w-50 h-60 sm:w-60 object-colver rounded-xl shadow-lg place-content-end-safe bg-[url(https://i.ytimg.com/vi/zIgpxKLVIQU/maxresdefault.jpg)]">
                <p className="w-full text-center underline text-white">Regular Wash & Fold</p>
                <p className="p-2 w-full text-center text-sm text-white">Regular Wash & Fold</p>
            </div>
            <div className="w-50 h-60 sm:w-60 object-colver rounded-xl shadow-lg place-content-end-safe bg-[url(https://i.ytimg.com/vi/zIgpxKLVIQU/maxresdefault.jpg)]">
                <p className="w-full text-center underline text-white">Regular Wash & Fold</p>
                <p className="p-2 w-full text-center text-sm text-white">Regular Wash & Fold</p>
            </div>
        </div>

        <div className="my-10 w-full text-center">
            <button className=" my-10 p-2 bg-orange-400 text-slate-100 rounded-lg h-auto w-50 border border-none">Explaore all Services</button>       
        </div>
    </div>
    )
}
