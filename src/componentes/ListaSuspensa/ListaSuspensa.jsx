import './ListaSuspensa.css'

const ListaSuspensa = (props) => {
  const aoEscolhido = (evento) => {
    props.aoAlterado(evento.target.value)
  }

  return (
    <div className="lista-suspensa">
      <label htmlFor={props.id}>{props.label}</label>
      <select id={props.id} value={props.valor} onChange={aoEscolhido}>
        {props.itens.map((item) => <option key={item}>{item}</option>)}
      </select>
    </div>
  )
}

export default ListaSuspensa
