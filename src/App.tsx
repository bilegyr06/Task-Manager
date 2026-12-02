import { useEffect, useState, type Dispatch, type SetStateAction } from "react"
import { v4 as uuidv4 } from "uuid"
import TaskView  from "./components/TaskView"
import TaskInput from "./components/TaskInput"

export type TaskItem = {
  id: string,
  task: string,
  isComplete: boolean,
}
export type TaskFilter = "All" | "Completed" | "Active"
const filters: TaskFilter[] = ["All", "Active", "Completed"]

function useStorage(
  initialValue: TaskItem[]
): [TaskItem[], Dispatch<SetStateAction<TaskItem[]>>]{
  const [tasks, setTasks] = useState<TaskItem[]>(()=>{
    const savedTasks = localStorage.getItem("tasks")
    return savedTasks === null? initialValue : JSON.parse(savedTasks)
  })
  
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  return [tasks, setTasks]
}

export default function App(){
  const [tasks, setTasks] =  useStorage([])
  const [view, setView] = useState<TaskFilter>("Active")
  const [input, setInput] = useState<string>("")

  function handleInputChange(value: string): void{
    setInput(value)
  }

  function handleTaskAddition(task:string) : void{
    const trimmedTask = task.trim()
    const newItem = {id: uuidv4() ,task: trimmedTask, isComplete: false}
    setTasks([...tasks, newItem])
    setInput("")
  }
  
  function handleTaskCompletion(id: string ,isComplete:boolean){
    setTasks(currentTasks => currentTasks.map(
      task => task.id === id ? {...task, isComplete} : task 
    ))
  }

  function handleTaskDeletion(id: string){
    setTasks(currentTasks => currentTasks.filter(
      task => task.id != id
    ))
  }

  const count = tasks.length
  const completedCount = tasks.filter(task => task.isComplete).length

  const visibleTasks = tasks.filter(task => 
    view === "All" || 
    (view === "Completed" ? task.isComplete : !task.isComplete),
  )

  return(
    <div>
      <h1>My Tasks</h1>
      <p>{completedCount} of {count} {visibleTasks.length === 1 ? "task" : "tasks"} completed</p>

      <TaskInput 
        onAddTask={handleTaskAddition} 
        input={input} 
        onInputChange={handleInputChange}
      />

      <div>
        <div>
          {filters.map(filter => (
            <button
              key={filter}
              type="button"
              aria-pressed = {view === filter}
              onClick={()=> setView(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <TaskView tasks={visibleTasks} view={view} onTaskComplete={handleTaskCompletion} onTaskDelete={handleTaskDeletion}/>

        <p>{count - completedCount} {visibleTasks.length === 1 ? "task" : "tasks"} remaining</p>
      </div>
    </div>
  )
};