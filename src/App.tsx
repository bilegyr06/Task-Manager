import { useState } from "react"
import { v4 as uuidv4 } from "uuid"
import TaskView  from "./components/TaskView"
import TaskInput from "./components/TaskInput"

export type taskItem = {
  id: string,
  task: string,
  isComplete: boolean,
}

type operation = "add"|"delete"
type view = "All"|"Completed"|"Active"

export default function App(){
  const [tasks, setTasks] =  useState<taskItem[]>([])
  const [view, setView] = useState<string>("Active")
  const [count, setCount] = useState<number>(0)
  const [input, setInput] = useState<string>("")

  function handleInputChange(value: string): void{
    setInput(value)
  }

  function handleTaskAddition(task:string) : void{
    event?.preventDefault()
    const newItem = {id: uuidv4() ,task: task, isComplete: false}
    setTasks([...tasks, newItem])
    setInput("")
  
    handleTaskCount("add")
  }

  function handleTaskCount(operation: operation){
    operation === "add"? setCount(c => c + 1): 
    count <= 0? setCount(0):setCount(c => c - 1) 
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
    
    handleTaskCount("delete")
  }

  const completedCount = tasks.filter(task => 
    task.isComplete).length
  
  function handleView(view: view){
    setView(view)
  }

  return(
    <div>
      <h1>My Tasks</h1>
      <p>{completedCount} of {count} tasks completed</p>

      <TaskInput onAddTask={handleTaskAddition} input={input} onInputChange={handleInputChange}></TaskInput>

      <div>
        <div>
          <button onClick={()=>handleView("All")}>All</button>
          <button onClick={()=>handleView("Active")}>Active</button>
          <button onClick={()=>handleView("Completed")}>Completed</button>
        </div>

        <TaskView tasks={tasks} view={view} onTaskComplete={handleTaskCompletion} onTaskDelete={handleTaskDeletion}/>

        <p>{count - completedCount} tasks remaining</p>
      </div>
    </div>
  )
};