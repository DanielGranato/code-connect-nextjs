'use client'

import { useRef } from "react"
import { postReply } from "@/app/actions"
import { Modal } from "../Modal"
import { Comment } from "../Comment"
import { Textarea } from "../Textarea"
import { SubmitButton } from "../SubmitButton"

import styles from './replymodal.module.css'

export const ReplyModal = ({ comment }) => {
    const modalRef = useRef(null)

    const submitReply = postReply.bind(null, comment)

    return (
        <>
            <Modal ref={modalRef}>
                <form action={submitReply} onSubmit={() => modalRef.current.closeModal()}>
                    <div className={styles.body}>
                        <Comment comment={comment} />
                    </div>
                    <div className={styles.divider}></div>
                    <Textarea required rows={8} name="text" placeholder="Digite aqui..." />
                    <div className={styles.footer}>
                        <SubmitButton>
                            Responder
                        </SubmitButton>
                    </div>
                </form>
            </Modal>
            <button className={styles.btn} onClick={() => modalRef.current.openModal()}>
                Responder
            </button>
        </>
    )
}
