import { useState } from 'react'
import useTasksContext from '../hooks/useTasksContext'
import userUserContext from '../hooks/useUserContext'
import useToastContext from '../hooks/useToastContext'

// TODO
//      Disable the close modal in cancel and modal window when deleting or isloading to prevent interuptions
//      Fallback when delete fetch does not work?
export default function DeleteModal({ taskToDelete, closeModal }) {
        const { dispatch } = useTasksContext()
        const { user } = userUserContext()
        const [ isLoading, setIsLoading ] = useState(false)
        const { showToast } = useToastContext()
        
        /* 
                Use rollback when using the optimistic updates.
                Its where you delete the task locally first for faster ux.
                If it fails to fetch delete then just add the tasktodelete back, the rollback.
                Then use toast with message: Failed to delete task
         */
        async function deleteTask() {
                setIsLoading(true)
                try {
                        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/tasks/${taskToDelete._id}`, {
                                method: 'DELETE',
                                headers: {
                                        authorization: `Bearer ${user.token}`
                                }
                        })
                        const json = await response.json()

                        if (!response.ok) {
                                showToast('Failed to delete task')
                                return // return in a try block still executes finally block
                        }

                        dispatch({type: 'DELETE', payload: json})
                }
                catch (error) {
                        console.log(error)
                }
                finally {
                        setIsLoading(false)
                        closeModal()
                }
        }
        
        return (
                <section onClick={() => !isLoading && closeModal()} className='delete-modal-window'>
                        <section onClick={event => event.stopPropagation()} className="delete-modal-body">
                                <h2 className="delete-modal-title">Delete task?</h2>
                                <br />
                                <p className="modal-message">This task will be permanently deleted. This action cannot be undone.</p>
                                <br />
                                <p className="modal-task">{taskToDelete.title}</p>
                                <br />
                                <div className="modal-buttons">
                                        <button onClick={deleteTask} className="delete-task-button" disabled={isLoading}>{isLoading ? 'Deleting...': 'Delete'}</button>
                                        <button onClick={closeModal} disabled={isLoading} className="cancel-delete-button">Cancel</button>
                                </div>
                        </section>
                </section>
        )
}