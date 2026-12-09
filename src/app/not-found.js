import { Heading } from "@/components/Heading";
import { ArrowBack } from "@/components/icons/ArrowBack";
import Image from "next/image";
import Link from "next/link";

import style from './_error/error.module.css'
import banner from './_error/404.png'

export default function NotFound() {
  return (
    <div className={style.container}>
      <Image src={banner} alt="Erro 404" />
      <Heading>Página não encontrada</Heading>
      <p className={style.textSmall}>Não encontramos o que você procura, volte para seguir navegando.</p>
      <Link href="/" className={style.link}>
        Voltar ao feed <ArrowBack color='#81FE88'/>
      </Link>
    </div>
  )
}