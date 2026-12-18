function MedicamentoCard(props) {
  return (
    <div className="medicamento-card">
      <h3>{props.nome}</h3>
      <p>Fabricante: {props.fabricante}</p>
      <p>Preço: R$ {props.preco}</p>
      <p>Estoque: {props.quantidade} unidades</p>
    </div>
  );
}
export default MedicamentoCard;