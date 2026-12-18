import { useDroppable } from '@dnd-kit/react'

export default function DragToDelete({ hoverOverDelete }) { // rename, drop to delete
        const { ref } = useDroppable({
                id: 'delete'
        })
       
        return (
                <section className="drag-to-delete">
                        <div className="drag-to-delete__delete" ref={ref}>
                                <span className={`material-symbols-rounded drag-to-delete__delete__icon ${hoverOverDelete ? 'hover' : ''}`}>delete</span>
                        </div>
                        <div className="drag-to-delete__backdrop-shadow"></div>
                </section>
        )
}