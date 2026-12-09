import Image from "next/image"
import Link from "next/link"
import { Avatar } from "../Avatar"
import styles from './cardPost.module.css'

export const CardPost = ({ post, highlight }) => {
    return (
        <article className={`${styles.card} ${highlight ? styles.cardHighlight : ''}`}>
            <header className={styles.header}>
                <figure className={`${styles.cover} ${highlight ? styles.coverHighlight : ''}`}>
                    <Image
                        src={post.cover}
                        fill
                        sizes={highlight ? '993px' : '486px'}
                        alt={`Capa do post de titulo: ${post.title}`} 
                    />
                </figure>
            </header>
            <section className={styles.body}>
                <h2>{post.title}</h2>
                <p>{post.body}</p>
                <Link href={`/posts/${post.slug}`} className={styles.link}>Ver detalhes</Link>
            </section>
            <footer className={styles.footer}>
                <Avatar 
                    imageSrc={post.author.avatar} 
                    name={post.author.username}
                />
            </footer>
        </article>
    )
}