import "./App.css";
import Header from "./components/header";
import Footer from "./components/Footer";
import Botao from "./components/Botao";
import Prato from "./components/Prato";

function App() {
  return (
    <>
    <Header />
      <div>
        <h1>Olá, Mundo React!</h1>
      </div>
      <p>testando elementos</p>
      <Prato />
      <Botao />
      <Footer />
    </>
  );
}

export default App;
