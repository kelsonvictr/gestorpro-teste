import { Link, useNavigate } from "react-router-dom"
import styles from "./Navbar.module.css"

const Navbar = ({ usuario, aoSair }) => {
  const navigate = useNavigate()

  const sair = () => {
    localStorage.removeItem("usuario")
    aoSair()
    navigate("/login")
  }

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logo}>🗂️ GestorPRO</Link>
      <div className={styles.links}>
        <Link to="/clientes">👥 Clientes</Link>
        <Link to="/fornecedores">🚚 Fornecedores</Link>
        <Link to="/produtos">📦 Produtos</Link>
        <span className={styles.usuario}>Olá, {usuario.nome}</span>
        <button className={styles.botaoSair} onClick={sair}>Sair</button>
      </div>
    </nav>
  )
}

export default Navbar
