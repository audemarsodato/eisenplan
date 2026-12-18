import { useDraggable } from "@dnd-kit/react"

export default function TaskCard({ taskTitle, id, hoverOverDelete }) {
        const { ref, isDragging, handleRef } = useDraggable({id})
       
        return (
                <section className={`kanban-board__task-card ${isDragging ? 'dragging' : ''} ${isDragging && hoverOverDelete ? 'hover-delete' : ''}`} ref={ref}>
                        <div className="kanban-board__task-card__drag-handle" ref={handleRef}>
                                <span className='material-symbols-outlined kanban-board__task-card__drag-handle__icon'>drag_indicator</span>
                        </div>
                        <div className="kanban-board__task-card__task">
                                <p className="kanban-board__task-card__task__title">{taskTitle}</p>
                        </div>
                </section>
        )
}