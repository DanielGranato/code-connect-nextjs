import { notFound } from "next/navigation"
import logger from "@/logger"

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
    return posts[0]
}

const PagePost = async ({ params }) => {
    const post = await getPostBySlug(params.slug)
    return <h1 style={{ color: 'white' }}>{post.title}</h1>
}

export default PagePost
