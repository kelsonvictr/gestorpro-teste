import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"
import styles from "./ClienteNovo.module.css"   // mesmo visual do cadastro — reuso!

const ClienteEditar = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [telefone, setTelefone] = useState("")
  const [cidade, setCidade] = useState("")

  useEffect(() => {
    // busca a ficha atual e PRÉ-ENCHE o formulário:
    axios.get("http://localhost:3000/clientes/" + id)
      .then((res) => {
        setNome(res.data.nome)
        setEmail(res.data.email)
        setTelefone(res.data.telefone)
        setCidade(res.data.cidade)
      })
  }, [id])

  const salvar = () => {
    axios.put("http://localhost:3000/clientes/" + id, {
      nome: nome,
      email: email,
      telefone: telefone,
      cidade: cidade
    })
      .then(() => navigate("/clientes"))
  }

  return (
    <div className={styles.pagina}>
      <div className={styles.cartao}>
        <h2>✏️ Editar cliente</h2>
        {/* os MESMOS 4 inputs controlados do cadastro */}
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
        <button className={styles.botaoPrimario} onClick={salvar}>💾 Salvar alterações</button>
      </div>
    </div>
  )
}

export default ClienteEditar