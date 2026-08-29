import { useState, useEffect } from "react"
import axios from "axios"
import styles from "./Clientes.module.css"
import { Link } from "react-router-dom"

const Clientes = () => {
  const [clientes, setClientes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)

  // dentro do componente, junto dos estados:
 const excluir = (id) => {
  if (window.confirm("Tem certeza que quer excluir este cliente?")) {
    axios.delete("http://localhost:3000/clientes/" + id)
      .then(() => {
        // o servidor já rasgou a ficha — agora avisamos a TELA:
        setClientes(clientes.filter((c) => c.id !== id))
      })
  }
}

  useEffect(() => {
    axios.get("http://localhost:3000/clientes")
      .then((res) => {
        setClientes(res.data)
        setCarregando(false)
      })
      .catch(() => {
        setErro(true)
        setCarregando(false)
      })
  }, [])

  if (carregando) { return <p>⏳ Carregando clientes...</p> }
  if (erro) { return <p>😵 Não consegui falar com o servidor. Ele está de pé?</p> }

  return (
    <div className={styles.pagina}>
      <h2>👥 Clientes</h2>
      <Link to="/clientes/novo" className={styles.botaoNovo}>+ Novo cliente</Link>
      <div className={styles.cartao}>
        <table className={styles.tabela}>
          <thead>
            <tr>
              <th>Nome</th><th>E-mail</th><th>Telefone</th><th>Cidade</th><th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((c) => (
              <tr key={c.id}>
                <td>{c.nome}</td>
                <td>{c.email}</td>
                <td>{c.telefone}</td>
                <td>{c.cidade}</td>
                <td className={styles.acoes}>
                  <Link to={"/clientes/" + c.id + "/editar"}>✏️ Editar</Link>{" "}
                  <button onClick={() => excluir(c.id)}>🗑️ Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Clientes