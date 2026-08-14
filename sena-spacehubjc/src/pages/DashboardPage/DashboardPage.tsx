import Boton from "../../components/Boton/Boton";
import TarjetaFicha from "../../components/TarjetaFicha/TarjetaFicha";

function DashboardPage() {
  return (
    <div className="dashboard">
      <h1>Panel Principal</h1>

      <Boton />

      <TarjetaFicha />
    </div>
  );
}

export default DashboardPage;