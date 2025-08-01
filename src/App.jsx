import NewProjectForm from './NewProjectForm'
import NoProject from './NoProject'
import Sidebar from './SideBar'
import { useState } from 'react'
import SelectedProject from './SelectedProject'
function App() {
	const [projectState, setProjectState] = useState({
		selectedProjectId: undefined,
		projects: [],
		tasks: []
	})
	function handleAddProject(projectData) {
		setProjectState(prevState => {
			const newProject = {
				...projectData,
				id: Math.random(),
			}
			return {
				...prevState,
				selectedProjectId: newProject.id,
				projects: [...prevState.projects, newProject],
			}
		})
	}
	function handleAddTask(text){
			setProjectState(prevState => {
				const taskId = Math.random();
				const newTask = {
					text: text,
					id: taskId,
					projectId: prevState.selectedProjectId,
				}
				return {
					...prevState,
					selectedProjectId: undefined,
					tasks: [newTask, ...prevState.tasks],
				}
			})
	}
	function handleDeleteTask(id){
		setProjectState(prevState => ({
			...prevState,
			
			tasks: prevState.tasks.filter(
				(task) => task.id !== id	),
		}))
	}
	function handleDeleteProject(){
			setProjectState(prevState => ({
				...prevState,
				selectedProjectId: undefined,
				projects: prevState.projects.filter((project) => project.id !== prevState.selectedProjectId)
			}))
	}
	function handleSelectProject (id){
		setProjectState(prevState => ({
			...prevState,
			selectedProjectId: id,
		}))
	}
	function handleStartAddProject() {
		setProjectState(prevState => ({
			...prevState,
			selectedProjectId: null,
		}))
	}
	function handleCancelAddProject(){
			setProjectState(prevState => ({
				...prevState,
				selectedProjectId: undefined,
			}))
	}
	function handleAddTask(text) {
		setProjectState(prevState => {
			const taskId = Math.random()
			const newTask = {
				text: text,
				id: taskId,
				projectId: prevState.selectedProjectId,
			}
			return {
				...prevState,
			
				tasks: [newTask, ...prevState.tasks],
			}
		})
	}

const selectedProject = projectState.projects.find(
	project => project.id === projectState.selectedProjectId
)

	let content

	if (projectState.selectedProjectId === null) {
		content = (
			<NewProjectForm
				onCancel={handleCancelAddProject}
				onAdd={handleAddProject}
			/>
		)
	} else if (projectState.selectedProjectId === undefined) {
		content = <NoProject onStartAddProject={handleStartAddProject} />
	} else if (selectedProject) {
		content = (
			<SelectedProject
				project={selectedProject}
				onDelete={handleDeleteProject}
				onAddTask={handleAddTask}
				onDeleteTask={handleDeleteTask}
				tasks={projectState.tasks.filter(
					task => task.projectId === selectedProject.id
				)}
			/>
		)
	}


	return (
		<div className='h-screen flex gap-8'>
			<Sidebar
				onSelectProject={handleSelectProject}
				onStartAddProject={handleStartAddProject}
				projects={projectState.projects}
				selectedProjectId={projectState.selectedProjectId}
			/>
			{content}
		</div>
	)
}

export default App
