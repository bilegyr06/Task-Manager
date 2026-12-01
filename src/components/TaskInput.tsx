export default function TaskInput(
    {onAddTask, input, onInputChange}: 
    {onAddTask: (a:string)=>void, input: string, onInputChange: (v: string)=> void}
){
    return (
      <form onSubmit={()=> onAddTask(input)}>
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