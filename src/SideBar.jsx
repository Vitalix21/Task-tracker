export default function Sidebar({
	onStartAddProject,
	projects,
	onSelectProject,
	selectedProjectId,
}) {
	return (
		<div className='rounded-lg w-full md:w-72 bg-[#281915] p-12 mt-11'>
			<h2 className='text-white text-3xl font-bold mb-12'>YOUR PROJECT</h2>
			<button
				onClick={onStartAddProject}
				className='rounded-lg px-5 py-3 bg-[#564d47] text-[#bfb2a4]'
			>
				+ Add Project
			</button>
			<ul className='mt-8'>
				{projects.map(project => {
						let cssClasses =
							'w-full text-left px-2 py-1 rounded-sm my-1 hover:text-stone-200 hover:bg-stone-800'
						cssClasses +=
							project.id === selectedProjectId
								? ' bg-stone-800 text-stone-200'
								: ' text-stone-400'

						return (
							<li key={project.id}>
								<button
									onClick={() => onSelectProject(project.id)}
									className={cssClasses}
								>
									{project.title}
								</button>
							</li>
						)
				})}
			</ul>
		</div>
	)
}
