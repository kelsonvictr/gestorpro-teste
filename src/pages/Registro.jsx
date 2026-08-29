import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"
import styles from "./Login.module.css"

const Registro = () => {
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const navigate = useNavigate()

  const registrar = () => {
    axios.post("http://localhost:3000/usuarios", {
      nome: nome,
      email: email,
      senha: senha
    })
      .then(() => navigate("/login"))
  }

  return (
    <div className={styles.pagina}>
      <div className={styles.cartao}>
        <h2>📝 Criar conta</h2>
        <div className={styles.campo}>
          <label>Nome</label>
          <input placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
        </div>
        <div className={styles.campo}>
          <label>E-mail</label>
          <input placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className={styles.campo}>
          <label>Senha</label>
          <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
        </div>
        <button className={styles.botaoPrimario} onClick={registrar}>Criar conta</button>
        <Link to="/login" className={styles.link}>Já tenho conta</Link>
      </div>
    </div>
  )
}

export default Registro
