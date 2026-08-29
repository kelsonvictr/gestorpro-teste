import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"
import styles from "./Login.module.css"

const Login = ({ aoEntrar }) => {
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [erro, setErro] = useState(false)
  const navigate = useNavigate()

  const entrar = () => {
    axios.get("http://localhost:3000/usuarios?email=" + email)
      .then((res) => {
        const usuario = res.data.find((u) => String(u.senha) === senha)
        if (usuario) {
          localStorage.setItem("usuario", JSON.stringify(usuario))
          aoEntrar(usuario)
          navigate("/")
        } else {
          setErro(true)
        }
      })
  }

  return (
    <div className={styles.pagina}>
      <div className={styles.cartao}>
        <h2>🔐 Entrar</h2>
        <div className={styles.campo}>
          <label>E-mail</label>
          <input placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className={styles.campo}>
          <label>Senha</label>
          <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
        </div>
        {erro && <p className={styles.erro}>E-mail ou senha inválidos</p>}
        <button className={styles.botaoPrimario} onClick={entrar}>Entrar</button>
        <Link to="/registro" className={styles.link}>Criar minha conta</Link>
      </div>
    </div>
  )
}

export default Login
