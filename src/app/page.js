import { CardPost } from "@/components/CardPost"
import logger from "@/logger"
import styles from './page.module.css'
import Link from "next/link"
import db from "../../prisma/db"

const POSTS_PER_PAGE = 6

async function getAllPosts (page) {
  try {
    const posts = await db.post.findMany({
      skip: (page - 1) * POSTS_PER_PAGE,
      take: POSTS_PER_PAGE,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      include: {
        author: true,
      },
    })
    const total = await db.post.count()
    const prev = page > 1 ? page - 1 : null
    const next = page * POSTS_PER_PAGE < total ? page + 1 : null
    return { data: posts, prev, next }

  } catch (error) {
    logger.error('Ops, alguma coisa correu mal', {error})
    return { data: [], prev: null, next: null }
  }
}

export default async function Home({ searchParams }) {
  const currentPage = Number(searchParams?.page) || 1
  const { data: posts, prev, next } = await getAllPosts(currentPage)
  return (
    <main className={styles.grid}>
      {posts.map(post =>  <CardPost key={post.id} post={post} />)}
      <div className={styles.links}>
        {prev && <Link href={`/?page=${prev}`}>Página anterior</Link>}
        {next && <Link href={`/?page=${next}`}>Próxima página</Link>}
      </div>
    </main>
  )
}