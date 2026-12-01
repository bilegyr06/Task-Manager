import { useState } from "react"
import { v4 as uuidv4 } from "uuid"

type taskItem = {
  id: string,
  task: string,
  isComplete: boolean,
}

export default function App(){
  const [tasks, setTasks] =  useState<taskItem[]>([])
  const [view, setView] = useState<string>("Active")
  const [count, setCount] = useState<number>(0)
  const [input, setInput] = useState<string>("")

  function handleInputChange(value: string): void{
    setInput(value)
  }

  function handleAddTask(task:string) : void{
    event?.preventDefault()
    const newItem = {id: uuidv4() ,task: task, isComplete: false}
    setTasks([...tasks, newItem])
  
    handleTaskCount()
  }

  function handleTaskCount(){
    setCount(c => c + 1)
  }  
  
  function handleTaskCompletion(id: string ,isComplete:boolean){
    setTasks(currentTasks => currentTasks.map(
      task => task.id === id ? {...task, isComplete} : task 
    ))
  }

  const completedCount = tasks.filter(task => 
    task.isComplete).length
  
  function handleView(view: string){
    view = view.trim()
    setView(view)
  }

  const taskItems = view === "Active"?
    tasks.filter(task => task.isComplete === false)
    .map(item =>(
    <li key={item.id}>
      <input 
      type="checkbox" 
      name={`task-${item.id}`} 
      value={item.task} 
      checked = {item.isComplete} 
      onChange={e => handleTaskCompletion(item.id, e.target.checked)}
      />
      <label htmlFor={`task-${item.id}`}>{item.task}</label>
    </li>
  )) : view == "Completed"?
  tasks.filter(task => task.isComplete === true)
    .map(item =>(
    <li key={item.id}>
      <input 
      type="checkbox" 
      name={`task-${item.id}`} 
      value={item.task} 
      checked = {item.isComplete} 
      onChange={e => handleTaskCompletion(item.id, e.target.checked)}
      />
      <label htmlFor={`task-${item.id}`}>{item.task}</label>
    </li>
  )) : view === "All"?
  tasks.map(item =>(
    <li key={item.id}>
      <input 
      type="checkbox" 
      name={`task-${item.id}`} 
      value={item.task} 
      checked = {item.isComplete} 
      onChange={e => handleTaskCompletion(item.id, e.target.checked)}
      />
      <label htmlFor={`task-${item.id}`}>{item.task}</label>
    </li>
  )) : <li>Oops, seems like you clicked the wrong thing</li>

  return(
    <div>
      <h1>My Tasks</h1>
      <p>{completedCount} of {count} tasks completed</p>

      <form onSubmit={()=> handleAddTask(input)}>
        <input 
        name="task-input"
        type="text" 
        placeholder="Enter a new task" 
        value={input} 
        onChange={e=>handleInputChange(e.target.value)}
        />
        <button type="submit" disabled={!input.trim()}>Add Task</button>        
      </form>

      <div>
        <div>
          <button onClick={()=>handleView("All")}>All</button>
          <button onClick={()=>handleView("Active")}>Active</button>
          <button onClick={()=>handleView("Completed")}>Completed</button>
        </div>

        <div>
          <ul>
            {taskItems}
          </ul>
        </div>

        <p>{count - completedCount} tasks remaining</p>
      </div>

    </div>
  )
};