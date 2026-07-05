import { useState } from "react"
import useTasksContext from '../hooks/useTasksContext'
import useToastContext from "../hooks/useToastContext"
import userUserContext from '../hooks/useUserContext'
import { isFull } from '../utilities'
import Spinner from "./icons/Spinner"

export default function Form({ isLoading }) {
        const [ taskInput, setTaskInput ] = useState(null)
        const { tasks, dispatch } = useTasksContext()
        const { showToast } = useToastContext()
        const { user } = userUserContext()
        const [ isAdding, setIsAdding ] = useState(false)
        
        // sundin at makinig kay trisha!!!
        async function handleSubmit(event) {
                event.preventDefault()

                const defaultQuadrant = 2

                if (isFull(defaultQuadrant, tasks)) {
                        showToast('Q2 quadrant is full. Complete or move a task first.')
                        return
                }

                if (!taskInput) {
                        showToast('Enter what you need to finish')
                        return
                }

                try {
                        setIsAdding(true)
                        const task = {title: taskInput}
                        
                        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/tasks`, {
                                method: 'POST',
                                headers: {
                                        'Content-Type': 'application/json',
                                        authorization: `Bearer ${user.token}`
                                },
                                body: JSON.stringify(task)
                        })

                        const json = await response.json()
                        
                        dispatch({type: 'ADD', payload: json})
                        setTaskInput('')
                }
                catch (error) {
                        console.log(error)
                }
                finally {
                        setIsAdding(false)
                }
        }

        {/*
                Make the placeholder change after unfocused
        */}
        let tasksSamples = [
                'Finish drafting Chapter 1 by 9:00 AM Monday',
                'Submit internship application before Friday',
                'Review calculus notes by 8:00 PM tonight',
                'Exercise for 30 minutes after work',
                'Prepare presentation slides before 2:00 PM Tuesday',
                'Call the dentist to schedule an appointment today',
                'Refactor task API before deployment',
                "Reply to client emails before lunch",
                "Go for a 30-minute walk after dinner",
                "Book a dental appointment this afternoon",
                "Call Mom before 8:00 PM",
                "Pay electricity bill before Friday"
        ]
        const [ placeholder, setPlaceholder ] = useState(() => {
                return tasksSamples[Math.floor(Math.random() * tasksSamples.length)]
        })

        return (
                <form onSubmit={handleSubmit}>
                        { (isAdding || isLoading) &&
                                <Spinner />
                        }
                        <input type='text' 
                                placeholder={isLoading ? 'Loading tasks...' : placeholder} 
                                disabled={isLoading || isAdding} 
                                value={taskInput} onChange={event => setTaskInput(event.target.value)}
                        />
                        {/* 
                        <p>Write clear, actionable tasks. Start with a verb and include a deadline when possible.</p>
                                Structure of an actionable task is:
                                        Action + Outcome + Deadline
                                e.g. Finish drafting Chapter 1 by 9:00 AM Monday
                                Proper actionable task answers: 
                                        What? → Finish drafting Chapter 1
                                        When? → By 9:00 AM Monday
                        */}
                </form>
        )
}