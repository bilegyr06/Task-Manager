import type { SubmitEvent } from "react"

type TaskInputProps = {
    onAddTask: (a:string)=>void, 
    input: string, 
    onInputChange: (v: string)=> void
}

export default function TaskInput({onAddTask, input, onInputChange}: TaskInputProps){
    function handleSubmit(event: SubmitEvent<HTMLFormElement>){
        event.preventDefault()
        onAddTask(input)
    }

    return (
      <form onSubmit={handleSubmit}>
        <input 
        name="task-input"
        type="text" 
        placeholder="Enter a new task" 
        value={input} 
        onChange={e=>onInputChange(e.target.value)}
        />
        <button type="submit" disabled={!input.trim()}>Add Task</button>        
      </form>        
    )
}