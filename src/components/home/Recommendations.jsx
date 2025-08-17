import TaskDefault from "./TaskDefault";

const Recommendations = () => {
    let taskList = ["Your first step towards Nature",
        "This is the best time to plant a tree nearby",
        "Enjoy monsoon & post your smile selfie",
        "Have you ever think of rainwater harvesting !"
    ];
    return (
        <div id="recommendations" className="w-full px-4">
            <h4 className="text-xl font-bold">Environmental Based Recommendations</h4>
            {taskList.map((task, index) => <TaskDefault taskContent={task} key={index} />)}
        </div>
    )
}

export default Recommendations