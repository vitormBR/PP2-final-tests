import { useEffect, useState } from 'react'

const URL_API = import.meta.env.VITE_URL_API || 'http://localhost:3000'

function App() {
  const [demandas, setDemandas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    fetch(`${URL_API}/api/demandas`)
      .then(resposta => resposta.json())
      .then(dados => setDemandas(dados))
      .catch(() => setErro('Não foi possível carregar as demandas.'))
      .finally(() => setCarregando(false))
  }, [])

  if (carregando) return <p className="mensagem">Carregando...</p>
  if (erro) return <p className="mensagem erro">{erro}</p>

  return (
    <div className="container">
      <h1>Demandas de Materiais</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Área</th>
            <th>Campus</th>
            <th>Itens</th>
            <th>Solicitante</th>
            <th>Apoiadores</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {demandas.map(demanda => (
            <tr key={demanda.id}>
              <td>{demanda.id}</td>
              <td>{demanda.titulo}</td>
              <td>{demanda.area}</td>
              <td>{demanda.campus}</td>
              <td>{demanda.itens}</td>
              <td>{demanda.solicitante?.nome}</td>
              <td>{demanda.apoiadores.length}</td>
              <td>{demanda.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App
