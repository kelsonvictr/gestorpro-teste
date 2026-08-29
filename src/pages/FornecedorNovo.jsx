import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import styles from "./FornecedorNovo.module.css"

const FornecedorNovo = () => {
  const [nome, setNome] = useState("")
  const [cnpj, setCnpj] = useState("")
  const [categoria, setCategoria] = useState("")
  const [telefone, setTelefone] = useState("")
  const navigate = useNavigate()

  const salvar = () => {
    if (nome === "") {
      alert("O nome é obrigatório!")
      return
    }
    axios.post("http://localhost:3000/fornecedores", {
      nome: nome,
      cnpj: cnpj,
      categoria: categoria,
      telefone: telefone
    })
      .then(() => navigate("/fornecedores"))
  }

  return (
    <div className={styles.pagina}>
      <div className={styles.cartao}>
        <h2>➕ Novo fornecedor</h2>
        <div className={styles.campo}>
          <label>Nome</label>
          <input placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
        </div>
        <div className={styles.campo}>
          <label>CNPJ</label>
          <input placeholder="CNPJ" value={cnpj} onChange={(e) => setCnpj(e.target.value)} />
        </div>
        <div className={styles.campo}>
          <label>Categoria</label>
          <input placeholder="Categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)} />
        </div>
        <div className={styles.campo}>
          <label>Telefone</label>
          <input placeholder="Telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />
        </div>
        <button className={styles.botaoPrimario} onClick={salvar}>💾 Salvar</button>
      </div>
    </div>
  )
}

export default FornecedorNovo
