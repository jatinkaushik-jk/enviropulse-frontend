
const DayDate = () => {
    const date = new Date();
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const weekday = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    return (
        <div id="dayDate" className="justify-self-end place-self-end px-8 pb-2 lg:p-2 text-nowrap w-min float-right">
            <div id="day" className="text-2xl">{weekday[date.getDay()]}</div>
            <div id="date" className="italic text-[#cccccc]">{date.getDate() + ' ' + months[date.getMonth()] + ' ' + date.getFullYear()}</div>
        </div>
    )
}

export default DayDate