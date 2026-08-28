import './Banner.css'

const Banner = (props) => {
  return (
    <header className="banner">
      <div className="banner-conteudo">
        <div className="marca-loja">
          <span>M</span>
          <div><strong>MICAEL</strong><small>TECH STORE</small></div>
        </div>
        <div className="banner-texto">
          <b>Sua vitrine de tecnologia</b>
          <h1>Cadastre. Organize. Encontre.</h1>
          <p>Produtos separados por seção e cards gerados dinamicamente com React.</p>
        </div>
        <div className="banner-resumo">
          <strong>{String(props.quantidade).padStart(2, '0')}</strong>
          <span>produtos no catálogo</span>
        </div>
      </div>
    </header>
  )
}

export default Banner
