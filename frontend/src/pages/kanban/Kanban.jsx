import { useEffect, useState } from 'react'
import { DragDropProvider } from '@dnd-kit/react'

import './Kanban.css'
import Header from './components/Header'
import Column from './components/Column'
import LineDivider from './components/LineDivider'
import DragToDelete from './components/DragToDelete'
import useToastContext from '../../hooks/useToastContext'

// TODO move these to a constants file
const kanbanTaskStatus =  {
        todo: 'todo',
        inProgress: 'in_progress',
        done: 'done'
}
const initialStatus = kanbanTaskStatus.todo
const maxTasksInProgress = 1
const maxTitleLengthChar = 50

// Nice-to-Have:
//      task card stacking when dropping task; making the newly added to the bottom and stacking them by the order they are added

export default function Kanban() {
        const [ kanbanBoardTitle, setKanbanBoardTitle ] = useState('')
        const [ task, setTask ] = useState('')
        const [ kanbanTasks, setKanbanTasks ] = useState([])

        const [ hasColDivider, setHasColDivider ] = useState(false)
        const [ isDragging, setIsDragging ] = useState(false)
        const [ hoverOverDelete, setHoverOverDelete ] = useState(false)
        const { showToast } = useToastContext() 
        const [ tasksInitialized, setTasksInitialized ] = useState(false)

        const handleSubmit = (event) => {
                event.preventDefault()

                if (!task) return

                const id = crypto.randomUUID()

                setKanbanTasks(current => [...current, {title: task, status: initialStatus, _id: id}])
                setTask('')
        }

        const updateTask = ({ taskId, targetColumnId }) => {
                if (!taskId || !targetColumnId) return

                for (const task of kanbanTasks) {
                        if (task._id === taskId && task.status === targetColumnId) return
                }

                if (targetColumnId === kanbanTaskStatus.inProgress) {
                        const inProgressCount = kanbanTasks.filter(task => task.status === kanbanTaskStatus.inProgress).length
                        
                        if (inProgressCount >= maxTasksInProgress) {
                                showToast('You can only do one task at a time.')
                                return
                        }
                }

                setKanbanTasks(current => current.map(task => {
                        if (task._id !== taskId) return task

                        return {...task, status: targetColumnId}
                }))
        }

        const deleteTask = (taskId) => {
                if (!taskId) return

                setKanbanTasks(current => current.filter(task => task._id !== taskId))
        }

        const handleOnChangeTitle = (event) => {
                const titleInput = (event.target.value)

                if (titleInput.length >= maxTitleLengthChar) {
                        showToast('Board title maximum of 50 characters only')
                        return
                }

                setKanbanBoardTitle(titleInput)
                localStorage.setItem('kanbanBoardTitle', titleInput.trim())
        }

        useEffect(() => {
                setTasksInitialized(false)
                const tasks = JSON.parse(localStorage.getItem('kanbanTasks')) ?? []
                const kanbanBoardTitle = localStorage.getItem('kanbanBoardTitle') ?? ''

                setKanbanBoardTitle(kanbanBoardTitle)
                setKanbanTasks(tasks)
                setTasksInitialized(true)
        }, [])

        useEffect(() => {
                if (!tasksInitialized) return

                if (!kanbanTasks) return

                localStorage.setItem('kanbanTasks', JSON.stringify(kanbanTasks))
        }, [kanbanTasks])
        
        return (
                <section className="kanban">
                        <div className="kanban-container">
                                <Header />

                                <section className="kanban-board">
                                        <div className="kanban-board__title-header">
                                                <input 
                                                        type="text" 
                                                        className="kanban-board__title-header-input" 
                                                        placeholder='Enter Kanban Board Title...' 
                                                        value={kanbanBoardTitle} 
                                                        onChange={handleOnChangeTitle}
                                                />
                                        </div>

                                        <div className="kanban-board__columns">
                                                <DragDropProvider
                                                        onDragStart={event => {
                                                                setIsDragging(true)
                                                        }}
                                                        onDragOver={event => {
                                                                setHoverOverDelete(event.operation.target?.id === 'delete')
                                                        }}
                                                        onDragEnd={event => {
                                                                if (event.canceled) {
                                                                        setIsDragging(false)
                                                                        return
                                                                }
                                                                
                                                                const targetColumnId = event.operation.target?.id
                                                                if (!targetColumnId) {
                                                                        setIsDragging(false)
                                                                        return
                                                                }

                                                                const taskId = event.operation.source.id

                                                                if (targetColumnId === 'delete') {
                                                                        deleteTask(taskId)
                                                                        setIsDragging(false)
                                                                        return
                                                                }

                                                                updateTask({taskId, targetColumnId})
                                                                setIsDragging(false)
                                                        }}
                                                >
                                                        {/* wrapp in dnd context provider */}
                                                        <Column name={'To Do'} id={kanbanTaskStatus.todo} tasks={kanbanTasks ? kanbanTasks.filter(task => task.status === kanbanTaskStatus.todo) : []} hoverOverDelete={hoverOverDelete} />
                                                        {hasColDivider && <LineDivider />}
                                                        <Column name={'In Progress'} id={kanbanTaskStatus.inProgress} tasks={kanbanTasks ? kanbanTasks.filter(task => task.status === kanbanTaskStatus.inProgress) : []} hoverOverDelete={hoverOverDelete} />
                                                        {hasColDivider && <LineDivider />}
                                                        <Column name={'Done'} id={kanbanTaskStatus.done} tasks={kanbanTasks ? kanbanTasks.filter(task => task.status === kanbanTaskStatus.done) : []} hoverOverDelete={hoverOverDelete} />
                                                        
                                                        {isDragging && <DragToDelete hoverOverDelete={hoverOverDelete} />}
                                                </DragDropProvider>
                                        </div>
                                </section>

                                <form className="kanban-form" onSubmit={handleSubmit}>
                                        <input type="text" placeholder='Enter task...' className='kanban-form__input' onChange={event => setTask(event.target.value)} value={task}/>
                                </form>
                        </div>
                </section>
        )
}