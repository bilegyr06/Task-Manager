import { type TaskFilter, type TaskItem } from "../App"
import List from "./List"

type TaskViewProps = {
  tasks: TaskItem[], 
  view: TaskFilter, 
  onTaskComplete: (a: string, b: boolean)=>void, 
  onTaskDelete: (a: string) => void
}

const emptyMessages: Record<TaskFilter, string> = {
  All: "Your list is clear. Add a task to get started.",
  Active: "No active tasks. Add one above when something comes up.",
  Completed: "Completed tasks will appear here.",
}  

export default function TaskView({ tasks, view, onTaskComplete, onTaskDelete }: TaskViewProps){
  if (tasks.length === 0) {
    return <p role="status">{emptyMessages[view]}</p>
  }  

  return(
    <ul>
      {tasks.map(task =>(
        <List 
        key={task.id}
        onTaskComplete={onTaskComplete} 
        onTaskDelete={onTaskDelete} 
        item={task}
        />
      ))}
    </ul>
  )
}