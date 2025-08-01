import { useState } from "react"

export default function NewTask({onAdd}){
	const [isInvalid, setIsInvalid] = useState(false)
  const[enteredTask, setEnteredTask]=useState('');
  function handleChange(event){
    setEnteredTask(event.target.value);
		setIsInvalid(false);
  }

  function handleClick(){
    if(enteredTask.trim() === ''){
			setIsInvalid(true);
      return;
    }
    onAdd(enteredTask)
    setEnteredTask('');

  }
  return (
		<div className='flex items-center gap-4'>
			<input
				onChange={handleChange}
				value={enteredTask}
				type='text'

				className='w-64 px-2 py-1 rounded-sm bg-stone-200'
			/>
			
			<button
				onClick={handleClick}
				className='text-stone-700 hover:text-stone-950'
			>
				Add Task
			</button>
			{isInvalid && (
				<p className="flex top-12 left-0 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded shadow-lg">Please write a name of task</p>
			)}
		</div>
	)
}