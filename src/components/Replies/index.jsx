'use client'

import { useEffect, useState } from "react"
import { Comment } from "../Comment"
import { ReplyModal } from "../ModalReply"

import styles from './replies.module.css'

export const Replies = ({ comment }) => {
    const [showReplies, setShowReplies] = useState(false)
    const [replies, setReplies] = useState([])

    useEffect(() => {
        if (!showReplies) return

        async function fetchReplies() {
            const response = await fetch(`/api/comment/${comment.id}/replies`)
            const data = await response.json()
            setReplies(data)
        }

        fetchReplies()
    }, [showReplies, comment.id])

    return (
        <div className={styles.replies}>
            <button
                className={styles.btn}
                onClick={() => setShowReplies(!showReplies)}
            >
                {showReplies ? 'Ocultar' : 'Ver'} respostas
            </button>
            {showReplies && (
                <ul>
                    {replies.map(reply => (
                        <li key={reply.id}>
                            <Comment comment={reply} />
                            <ReplyModal comment={reply} />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
