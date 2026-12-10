import { notFound } from "next/navigation"
import logger from "@/logger"
import { remark } from "remark"
import html from "remark-html"
import { CardPost } from "@/components/CardPost"
import { CommentList } from "@/components/CommentList"
import styles from "./page.module.css"
import db from "../../../../prisma/db"

async function getPostBySlug(slug) {
    let post
    try {
        post = await db.post.findFirst({
            where: { slug },
            include: {
                author: true,
                comments: {
                    where: { parentId: null },
                    orderBy: { createdAt: 'desc' },
                    include: { author: true },
                },
            },
        })
    } catch (error) {
        logger.error('Ops, alguma coisa correu mal', { error })
        throw error
    }

    // fora do try/catch: notFound() funciona lançando uma exceção interna do Next
    if (!post) {
        notFound()
    }
    logger.info('Post obtido com sucesso')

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
            <CommentList comments={post.comments} />
        </div>
    )
}

export default PagePost
