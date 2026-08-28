import { useState } from 'react'
import CampoTexto from '../CampoTexto/CampoTexto'
import ListaSuspensa from '../ListaSuspensa/ListaSuspensa'
import Botao from '../Botao/Botao'
import { obterLogoMarca } from '../../logosMarcas'
import './Formulario.css'

const Formulario = (props) => {
  const [secao, setSecao] = useState(props.secoes[0])
  const [marca, setMarca] = useState(props.marcas[0])
  const [nome, setNome] = useState('')
  const [preco, setPreco] = useState('')
  const [condicao, setCondicao] = useState('Novo')

  const aoSalvar = (evento) => {
    evento.preventDefault()

    props.aoProdutoCadastrado({
      id: `${Date.now()}-${nome}`,
      secao,
      marca,
      nome: nome.trim(),
      preco: Number(preco),
      condicao,
    })

    setSecao(props.secoes[0])
    setMarca(props.marcas[0])
    setNome('')
    setPreco('')
    setCondicao('Novo')
  }

  return (
    <section className="formulario">
      <form onSubmit={aoSalvar}>
        <div className="formulario-cabecalho">
          <span>+</span>
          <div><small>Cadastro rápido</small><h2>Dados do produto</h2></div>
        </div>

        <div className="formulario-grade">
          <ListaSuspensa id="secao" label="Seção" itens={props.secoes} valor={secao} aoAlterado={(valor) => setSecao(valor)} />
          <div className="campo-marca">
            <ListaSuspensa id="marca" label="Marca" itens={props.marcas} valor={marca} aoAlterado={(valor) => setMarca(valor)} />
            <div className="marca-preview">
              <img src={obterLogoMarca(marca)} alt={`Logotipo da marca ${marca}`} />
              <span>Logotipo selecionado: {marca}</span>
            </div>
          </div>
          <CampoTexto id="nome" classe="campo-largo" label="Nome do produto" placeholder="Ex.: Notebook Dell Inspiron 15" valor={nome} aoAlterado={(valor) => setNome(valor)} />
          <CampoTexto id="preco" tipo="number" label="Preço (R$)" placeholder="0,00" valor={preco} min="0.01" step="0.01" aoAlterado={(valor) => setPreco(valor)} />

          <fieldset className="campo-condicao">
            <legend>Condição</legend>
            <div>
              <label><input type="radio" name="condicao" value="Novo" checked={condicao === 'Novo'} onChange={(evento) => setCondicao(evento.target.value)} /> Novo</label>
              <label><input type="radio" name="condicao" value="Usado" checked={condicao === 'Usado'} onChange={(evento) => setCondicao(evento.target.value)} /> Usado</label>
            </div>
          </fieldset>
        </div>

        <Botao>Inserir produto</Botao>
      </form>
    </section>
  )
}

export default Formulario
