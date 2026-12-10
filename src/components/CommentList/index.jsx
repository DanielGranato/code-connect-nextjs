import { Comment } from "../Comment"
import styles from './commentlist.module.css'

export const CommentList = ({ comments }) => {
    return (
        <section className={styles.comments}>
            <h2>Comentários</h2>
            {comments.length === 0 ? (
                <p className={styles.empty}>Ainda não há comentários neste post.</p>
            ) : (
                <ul>
                    {comments.map(comment => (
                        <li key={comment.id}>
                            <Comment comment={comment} />
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}
