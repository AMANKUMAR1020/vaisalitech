import DashboardOverview from '../DashboardOverview/DashboardOverview';
import Navbar from '../NavBar'
import VerticalNavbar from "../VerticalNavbar";

export default function Page(){
    console.log('sometingh went wrong')
    return (
        <>
        <Navbar/>
        <div className='flex h-screen w-screen'>
            <VerticalNavbar/>
            <DashboardOverview/>
        </div>
        </>
)
}