'use server'

import db from "../../../prisma/db";

export async function incrementThumbsUp(post) {
    
    await db.post.update({
        where: {
            id: post.id
        },
        data: {
            likes: {
                increment: 1
            }
        }
    })
}

export async function postComment(post, formData) {

    const author = await db.user.findFirst()

    await db.comment.create({
        data: {
            text: formData.get('text'),
            authorId: author.id,
            postId: post.id
        }
    })
}
