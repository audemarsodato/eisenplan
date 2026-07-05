import Quadrants from '../components/Quadrants'
import Form from '../components/Form'
import { useEffect, useState } from 'react'
import useTasksContext from '../hooks/useTasksContext'
import userUserContext from '../hooks/useUserContext'
import DeleteModal from '../components/DeleteModal'
import Header from '../components/Header'

// TODOS:
//      drag reordering for task
//      stack task, make it an array of toasts
//      add animation transition when marking tasks done or deleting tasks
//      q3 and q4 colors may be too bright
//      TRY making drop animation consistent
export default function Main() {
        const { dispatch } = useTasksContext()
        const { user, dispatch: userDispatch } = userUserContext()
        const [ isLoading, setIsLoading ] = useState(true)

        useEffect(() => {
                getTasks()
        }, [])

        const [ taskToDelete, setTaskToDelete ] = useState(null)
        
        async function getTasks() {
                try {
                        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/tasks`, {
                                headers: {
                                        authorization: `Bearer ${user.token}`
                                }
                        })
                        const json = await response.json()
                        dispatch({type: 'SET', payload: json})
                }
                catch(error) {
                        console.log(error)
                }
                finally {
                        setIsLoading(false)
                }
        }

        return (
                <section className='app'>
                        <Header />
                        <Quadrants onDelete={setTaskToDelete} isLoading={isLoading}/>
                        <Form isLoading={isLoading}/>
                        {taskToDelete &&
                                <DeleteModal taskToDelete={taskToDelete} closeModal={() => setTaskToDelete(null)}/>
                        }
                </section>
        )
}