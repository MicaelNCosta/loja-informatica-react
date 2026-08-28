import './Produto.css'
import { obterLogoMarca } from '../../logosMarcas'

const Produto = (props) => {
  const precoFormatado = Number(props.preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  return (
    <article className="produto">
      <div className="produto-imagem" style={{ backgroundColor: `${props.cor}12` }}>
        <img src={obterLogoMarca(props.marca)} alt={`Logotipo da marca ${props.marca}`} />
        <span>{props.marca}</span>
      </div>
      <div className="produto-informacoes">
        <small className={props.condicao.toLowerCase()} style={props.condicao === 'Novo' ? { color: props.cor } : {}}>{props.condicao}</small>
        <h4>{props.nome}</h4>
        <strong>{precoFormatado}</strong>
      </div>
    </article>
  )
}

export default Produto
