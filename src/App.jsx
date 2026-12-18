import Cabecalho from "./Cabecalho";
import MedicamentoCard from "./MedicamentoCard";
import Rodape from "./Rodape";
import "./App.css";

export default function App() {
  return (
    <div className="container">
      <Cabecalho />
      <main>
        <h2>Nossos medicamentos</h2>
        <div className="produtos">
          <MedicamentoCard nome="Dipirona 500mg" fabricante="Genérico" preco="8,90" quantidade={40} />
          <MedicamentoCard nome="Paracetamol 750mg" fabricante="Medley" preco="12,50" quantidade={30} />
          <MedicamentoCard nome="Ibuprofeno 400mg" fabricante="EMS" preco="15,00" quantidade={25} />
          <MedicamentoCard nome="Amoxicilina 500mg" fabricante="Eurofarma" preco="22,00" quantidade={12} />
          <MedicamentoCard nome="Vitamina C" fabricante="Cimed" preco="18,30" quantidade={50} />
        </div>
      </main>
      <Rodape />
    </div>
  );
}