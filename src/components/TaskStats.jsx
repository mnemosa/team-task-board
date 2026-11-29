import "../index.css"

function TaskStats({tasks}){
    const allDone = tasks.length > 0 && 
    tasks.every((task) => task.completed)
    const doneCount = tasks.filter((task) => task.completed).length

    return allDone ? <p>All tasks completed 🎉</p>
    : <p>{doneCount} of {tasks.length} tasks completed</p>
}
export default TaskStats
