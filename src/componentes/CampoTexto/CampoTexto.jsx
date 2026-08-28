import './CampoTexto.css'

const CampoTexto = (props) => {
  const aoDigitado = (evento) => {
    props.aoAlterado(evento.target.value)
  }

  return (
    <div className={`campo-texto ${props.classe || ''}`}>
      <label htmlFor={props.id}>{props.label}</label>
      <input
        id={props.id}
        type={props.tipo || 'text'}
        value={props.valor}
        onChange={aoDigitado}
        placeholder={props.placeholder}
        min={props.min}
        step={props.step}
        required
      />
    </div>
  )
}

export default CampoTexto
