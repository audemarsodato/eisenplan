import { useDroppable } from '@dnd-kit/react'

import TaskCard from "./TaskCard"

export default function Column({ id, name, tasks = [], hoverOverDelete }) {
        const { ref } = useDroppable({
                id: id
        })

        const displayTasks = tasks.map(task => <TaskCard taskTitle={task.title} key={task._id} id={task._id} hoverOverDelete={hoverOverDelete} />)
       
        return (
                <section className="kanban-board__column" ref={ref}>
                        <h2 className="kanban-board__column__title">{name}</h2>
                        <div className="kanban-board__column__tasks">
                                {displayTasks}
                        </div>
                </section>
        )
}