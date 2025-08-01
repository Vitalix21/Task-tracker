import { useRef } from 'react'
import Input from './Input'
import Modal from './ErrorModal'
export default function NewProjectForm({ onAdd, onCancel }) {
	const modal = useRef()
	const title = useRef()
	const description = useRef()
	const dueDate = useRef()

	function handleSave() {
		const enteredTitle = title.current.value
		const enteredDescription = description.current.value
		const enteredDueDate = dueDate.current.value
		//validation
		if (
			enteredTitle.trim() === '' ||
			enteredDescription.trim() === '' ||
			enteredDueDate.trim() === ''
		) {
			//showErrorModal
			modal.current.open()
			return
		}
		onAdd({
			title: enteredTitle,
			description: enteredDescription,
			dueDate: enteredDueDate,
		})
	}

	return (
		<>
			<Modal buttonCaption='Okay' ref={modal}>
				<h2 className='text-stone-500 my-8 text-3xl font-bold'>
					Invalid input
				</h2>
				<p className='mb-10 text-xl text-[#685549] font-normal'>Oops...</p>
				<p className='mb-10 text-xl text-[#685549] font-normal'>
					Please make sure you provide a valid value for every input field.
				</p>
			</Modal>
			<div className='w-[35rem] mt-16'>
				<menu className='flex items-center justify-end gap-4 my-4'>
					<li>
						<button
							onClick={onCancel}
							className='text-stone-800 hover:text-stone-950'
						>
							Cancel
						</button>
					</li>
					<li>
						<button
							onClick={handleSave}
							className='px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950'
						>
							Save
						</button>
					</li>
				</menu>
				<div>
					<Input ref={title} label='Title' />
					<Input ref={description} label='Description' textarea />
					<Input type='date' ref={dueDate} label='Due Date' />
				</div>
			</div>
		</>
	)
}
