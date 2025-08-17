
const InsightCard = (props) => {
    return (
        <div className="w-52 h-44 bg-white rounded-md shadow-md p-2 hover:scale-105 hover:shadow-xl transition-all">{props.children}</div>
    )
}

export default InsightCard