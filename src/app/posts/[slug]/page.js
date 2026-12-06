import { notFound } from "next/navigation"
import logger from "@/logger"
import { remark } from "remark"
import html from "remark-html"
import { CardPost } from "@/components/CardPost"
import styles from "./page.module.css"

async function getPostBySlug(slug) {
    const response = await fetch(`http://localhost:3042/posts?slug=${slug}`)
    if (!response.ok) {
        logger.error('Ops, alguma coisa correu mal')
        throw new Error(`Falha ao buscar o post: ${response.status}`)
    }
    logger.info('Post obtido com sucesso')

    // json-server 0.17 devolve um array, mesmo com um único resultado
    const posts = await response.json()
    if (posts.length === 0) {
        notFound()
    }
    const post = posts[0]

    // converte o markdown do post em HTML (roda no servidor)
    const processedContent = await remark().use(html).process(post.markdown)
    post.markdown = processedContent.toString()

    return post
}

const PagePost = async ({ params }) => {
    const post = await getPostBySlug(params.slug)
    return (
        <div>
            <CardPost post={post} highlight />
            <h3 className={styles.subtitle}>Código:</h3>
            <div className={styles.code}>
                <div dangerouslySetInnerHTML={{ __html: post.markdown }} />
            </div>
        </div>
    )
}

export default PagePost
