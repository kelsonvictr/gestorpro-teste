import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import api from "../api.js"
import styles from "./Dashboard.module.css"

const Dashboard = () => {
  const [clientes, setClientes] = useState([])
  const [fornecedores, setFornecedores] = useState([])
  const [produtos, setProdutos] = useState([])

  useEffect(() => {
    api.get("/clientes").then((res) => setClientes(res.data))
    api.get("/fornecedores").then((res) => setFornecedores(res.data))
    api.get("/produtos").then((res) => setProdutos(res.data))
  }, [])

  const estoqueBaixo = produtos.filter((p) => p.estoque < 5).length

  return (
    <div className={styles.painel}>
      <h2>📊 Visão geral</h2>
      <div className={styles.cards}>
        <Link to="/clientes" className={styles.card}>
          <strong>{clientes.length}</strong>
          <span>👥 clientes</span>
        </Link>
        <Link to="/fornecedores" className={styles.card}>
          <strong>{fornecedores.length}</strong>
          <span>🚚 fornecedores</span>
        </Link>
        <Link to="/produtos" className={styles.card}>
          <strong>{produtos.length}</strong>
          <span>📦 produtos</span>
        </Link>
      </div>
      {estoqueBaixo > 0 && (
        <p className={styles.alerta}>⚠️ {estoqueBaixo} produtos com estoque baixo</p>
      )}
    </div>
  )
}

export default Dashboard