import { useState } from 'react'
import Banner from './componentes/Banner/Banner'
import Formulario from './componentes/Formulario/Formulario'
import Secao from './componentes/Secao/Secao'
import './App.css'

function App() {
  const secoes = [
    { nome: 'Computadores', corPrimaria: '#2563eb', corSecundaria: '#eff6ff' },
    { nome: 'Acessórios', corPrimaria: '#7c3aed', corSecundaria: '#f5f3ff' },
    { nome: 'Impressoras', corPrimaria: '#0891b2', corSecundaria: '#ecfeff' },
    { nome: 'Games', corPrimaria: '#dc2626', corSecundaria: '#fff1f2' },
    { nome: 'Gadgets', corPrimaria: '#ca8a04', corSecundaria: '#fefce8' },
  ]

  const marcas = ['HP', 'Dell', 'Positivo', 'Asus', 'Xing Ling genérico']
  const [produtos, setProdutos] = useState([])

  const adicionaProduto = (produto) => {
    const listaNova = produtos.slice()
    listaNova.push(produto)
    setProdutos(listaNova)
  }

  const listaSecoes = secoes.map((secao) => secao.nome)

  return (
    <main>
      <Banner quantidade={produtos.length} />
      <Formulario
        secoes={listaSecoes}
        marcas={marcas}
        aoProdutoCadastrado={(produto) => adicionaProduto(produto)}
      />

      <section className="catalogo">
        <div className="catalogo-cabecalho">
          <div>
            <span>Catálogo</span>
            <h2>Produtos cadastrados</h2>
          </div>
          <strong>{produtos.length} {produtos.length === 1 ? 'produto' : 'produtos'}</strong>
        </div>

        {produtos.length === 0 && (
          <div className="estado-vazio">
            <b>+</b>
            <h3>Nenhum produto cadastrado</h3>
            <p>Preencha o formulário para criar o primeiro card da loja.</p>
          </div>
        )}

        {secoes.map((secao) => (
          <Secao
            key={secao.nome}
            nome={secao.nome}
            corPrimaria={secao.corPrimaria}
            corSecundaria={secao.corSecundaria}
            produtos={produtos.filter((produto) => produto.secao === secao.nome)}
          />
        ))}
      </section>

      <footer>Loja de Informática • Projeto de Programação para Web II •2026•</footer>
    </main>
  )
}

export default App
