import { CardPost } from "@/components/CardPost"
import logger from "@/logger"
import styles from './page.module.css'
import Link from "next/link"

/*const post = {

  "id": 1,
  "cover": "https://raw.githubusercontent.com/viniciosneves/code-connect-assets/main/posts/introducao-ao-react.png",
  "title": "Introdução ao React",
  "slug": "introducao-ao-react",
  "body": "Neste post, vamos explorar os conceitos básicos do React, uma biblioteca JavaScript para construir interfaces de usuário. Vamos cobrir componentes, JSX e estados.",
  "markdown": "javascript\nfunction HelloComponent() {\n  return <h1>Hello, world!</h1>;\n}\n",
  "author": {
    "id": 101,
    "name": "Ana Beatriz",
    "username": "anabeatriz_dev",
    "avatar": "https://raw.githubusercontent.com/viniciosneves/code-connect-assets/main/authors/anabeatriz_dev.png"
  }
*/

const POSTS_PER_PAGE = 6

// json-server 0.17: paginação com _page/_limit; o total vem no header X-Total-Count
async function getAllPosts (page) {
  const response = await fetch(`http://localhost:3042/posts?_page=${page}&_limit=${POSTS_PER_PAGE}`)
  if (!response.ok) {
    logger.error('Ops, alguma coisa correu mal')
    return { data: [], prev: null, next: null }
  }
  logger.info('Posts obtidos com sucesso')

  const data = await response.json()
  const total = Number(response.headers.get('X-Total-Count'))
  const prev = page > 1 ? page - 1 : null
  const next = page * POSTS_PER_PAGE < total ? page + 1 : null
  return { data, prev, next }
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