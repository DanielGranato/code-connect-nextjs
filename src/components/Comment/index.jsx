import { Avatar } from "../Avatar"
import styles from './comment.module.css'

export const Comment = ({ comment }) => {
    return (
        <article className={styles.comment}>
            <div className={styles.author}>
                <Avatar
                    imageSrc={comment.author.avatar}
                    name={comment.author.username}
                />
            </div>
            <p>{comment.text}</p>
        </article>
    )
}
