import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"
import styles from "./FornecedorNovo.module.css"

const FornecedorEditar = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [nome, setNome] = useState("")
  const [cnpj, setCnpj] = useState("")
  const [categoria, setCategoria] = useState("")
  const [telefone, setTelefone] = useState("")

  useEffect(() => {
    axios.get("http://localhost:3000/fornecedores/" + id)
      .then((res) => {
        setNome(res.data.nome)
        setCnpj(res.data.cnpj)
        setCategoria(res.data.categoria)
        setTelefone(res.data.telefone)
      })
  }, [id])

  const salvar = () => {
    axios.put("http://localhost:3000/fornecedores/" + id, {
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
        <h2>✏️ Editar fornecedor</h2>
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
        <button className={styles.botaoPrimario} onClick={salvar}>💾 Salvar alterações</button>
      </div>
    </div>
  )
}

export default FornecedorEditar
