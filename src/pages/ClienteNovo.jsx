import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import styles from "./ClienteNovo.module.css"

const ClienteNovo = () => {
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [telefone, setTelefone] = useState("")
  const [cidade, setCidade] = useState("")
  const navigate = useNavigate()

  const salvar = () => {
    if (nome === "") {
      alert("O nome é obrigatório!")
      return   // o porteiro do Cap 8: para aqui, nem chama a API
    }
    axios.post("http://localhost:3000/clientes", {
      nome: nome,
      email: email,
      telefone: telefone,
      cidade: cidade
    })
      .then(() => navigate("/clientes"))   // salvou? volta pra lista
  }

  return (
    <div className={styles.pagina}>
      <div className={styles.cartao}>
        <h2>➕ Novo cliente</h2>
        <div className={styles.campo}>
          <label>Nome</label>
          <input placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
        </div>
        <div className={styles.campo}>
          <label>E-mail</label>
          <input placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className={styles.campo}>
          <label>Telefone</label>
          <input placeholder="Telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />
        </div>
        <div className={styles.campo}>
          <label>Cidade</label>
          <input placeholder="Cidade" value={cidade} onChange={(e) => setCidade(e.target.value)} />
        </div>
        <button className={styles.botaoPrimario} onClick={salvar}>💾 Salvar</button>
      </div>
    </div>
  )
}

export default ClienteNovo