import Logo from '../Logo'

export default function Footer(){
    return(
    <div className="p-5 h-auto w-screen max-w-[95%]">
        <div className="my-2 text-center text-2xl font-semibold p-5">FabriCare</div>
        <div className="text-center text-sm font-semibold p-5">Your Laundry, Our Care – Fast, Fresh & Hassle-Free!</div>
        <div className="h-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 place-items-center">
            <div className="w-40 h-auto flex justify-start flex-col">
                <div className="p-2 text-xl font-semibold">Quick Links</div>
                <p className="p-1 text-md">Home</p>
                <p className="p-1 text-md">Services</p>
                <p className="p-1 text-md">Pricing</p>
                <p className="p-1 text-md">Contact Us </p>
                <p className="p-1 text-md">FAQ</p>
                <p className="p-1 text-center text-sm">Happy Customers</p>
            </div>
            <div className="w-40 h-auto flex justify-start flex-col">
                <div className="p-2 text-xl font-semibold">Customer Support</div>
                <p className="p-1 text-md">WhatsApp</p>
                <p className="p-1 text-md">Email & Live Chat</p>
            </div>
            <div className="w-40 h-auto flex justify-start flex-col">
                <div className="p-2 text-xl font-semibold">Social Media</div>
                <p className="p-1 text-md">WhatsApp</p>
                <p className="p-1 text-md">bksy</p>
                <p className="p-1 text-md">odessy</p>
                <p className="p-1 text-md">9gag</p>
            </div>
        </div>
        <div className="my-10 text-center text-sm font-semibold p-5">Terms & Conditions | Privacy Policy</div>
    </div>
    )
}


