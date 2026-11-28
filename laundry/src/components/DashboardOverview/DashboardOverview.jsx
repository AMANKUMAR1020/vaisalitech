
export default function DashboardOverview(){
    return(
        <div>
            DashboardOverview
            <Task/>
            <LiveTracking/>
        </div>
    )
}

function Task(){
    return(<div className="">
        Task
    </div>)
}

function LiveTracking(){
    return(<div className="">
        Live Tracking
    </div>)
}