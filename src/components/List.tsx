import type { taskItem } from "../App";


export default function List({item, onTaskComplete, onTaskDelete}: 
    {
        item: taskItem,
        onTaskComplete: (a: string, b: boolean)=>void,
        onTaskDelete: (a: string) => void
    }
){
    return(
        <li key={item.id}>
            <input 
            type="checkbox" 
            name={`task-${item.id}`} 
            value={item.task} 
            checked = {item.isComplete} 
            onChange={e => onTaskComplete(item.id, e.target.checked)}
            />
            <label htmlFor={`task-${item.id}`}>{item.task}</label>
            <button onClick={()=>onTaskDelete(item.id)}>X</button>
        </li>
    )
}