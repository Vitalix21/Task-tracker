import photo from '../public/logo.png'

export default function NoProject({ onStartAddProject }) {
	return (
		<div className='flex flex-col flex-1 items-center justify-center'>
			<img src={photo} alt='photo logo' className='w-24 h-24' />
			<h1 className='my-8 text-3xl font-bold'>No Project Selected</h1>
			<p className='mb-10 text-xl text-[#8b7364] font-normal'>
				Select a project or get started with a new one
			</p>
			<button
				onClick={onStartAddProject}
				className='bg-[#3e3229] text-[#bfb2a4] text-xl rounded-lg px-5 py-3'
			>
				Create new project
			</button>
		</div>
	)
}
