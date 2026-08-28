import Produto from '../Produto/Produto'
import './Secao.css'

const Secao = (props) => {
  if (props.produtos.length === 0) return ''

  return (
    <section className="secao" style={{ backgroundColor: props.corSecundaria }}>
      <div className="secao-cabecalho">
        <div><span style={{ backgroundColor: props.corPrimaria }}></span><h3>{props.nome}</h3></div>
        <b style={{ color: props.corPrimaria }}>{props.produtos.length} {props.produtos.length === 1 ? 'item' : 'itens'}</b>
      </div>
      <div className="produtos">
        {props.produtos.map((produto) => <Produto key={produto.id} {...produto} cor={props.corPrimaria} />)}
      </div>
    </section>
  )
}

export default Secao
