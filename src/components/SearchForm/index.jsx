import { Button } from '../Button'
import styles from './searchform.module.css'

export const SearchForm = () => {
    return (
        <form className={styles.form} action="/">
            <input
                className={styles.input}
                type="search"
                name="q"
                aria-label="Buscar posts"
                placeholder="Digite o que você procura"
            />
            <Button type="submit">Buscar</Button>
        </form>
    )
}
