import { type taskItem } from "../App"
import List from "./List"

export default function TaskView(
    { tasks ,view, onTaskComplete }: 
    {tasks: taskItem[], view: string, onTaskComplete: (a: string, b: boolean)=>void}
){
  const taskItems = view === "Active"?
    tasks.filter(task => task.isComplete === false)
    .map(item =>(
    <List onTaskComplete={onTaskComplete} item={item}></List>
  )) : view == "Completed"?
  tasks.filter(task => task.isComplete === true)
    .map(item =>(
    <List onTaskComplete={onTaskComplete} item={item}></List>
  )) : view === "All"?
  tasks.map(item =>(
    <List onTaskComplete={onTaskComplete} item={item}></List>
  )) : <li>Oops, seems like you clicked the wrong thing</li>

    return(
        <div>
          <ul>
            {taskItems}
          </ul>
        </div>
    )
}