// export default function Feedbacks() {
//   return (
//     <div className="p-5 w-full max-w-[95%] mx-auto">
//       <div className="my-10 text-center text-2xl font-semibold">What Customers Say</div>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
//         {[" "," "," "," "].map((_, index) => (
//           <div
//             key={index}
//             className="w-full h-60 flex justify-center items-center flex-col bg-slate-100 rounded shadow-md"
//           >
//             <p className="text-gray-600">Customer feedback #{index + 1}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }









export default function Feedbacks(){
    return(
    <div className="p-5 h-auto w-screen max-w-[95%]">
        <div className="my-10 text-center text-2xl font-semibold p-5">What Customers Say</div>
        <div className="h-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 divide-x-1 divide-y-1 place-items-center snap-x">
            <div className="snap-center w-45 h-60 flex justify-center items-center flex-col bg-slate-100 "></div>
            <div className="snap-center w-45 h-60 flex justify-center items-center flex-col bg-slate-100 "></div>
            <div className="snap-center w-45 h-60 flex justify-center items-center flex-col bg-slate-100 "></div>
            <div className="snap-center w-45 h-60 flex justify-center items-center flex-col bg-slate-100 "></div>
        </div>
        <div className="p-5 my-10 w-auto h-auto bg-slate-700">
            <p className="p-5 min-w-60 w-1/3 text-4xl font-bold">Welcome Bonus - Free Shipping on Your First Order!</p>
            <button className="my-10 p-2 mx-6 bg-orange-400 text-slate-100 rounded-lg h-auto w-50 border border-none">Sign Up & Clean Offer</button>       
        </div>
    </div>
    )
}