import Footer from "./components/Footer"
import Header from "./components/Header"
import Introdcution from "./components/Introdcution"
import Projects from "./components/Projects"
import Skills from "./components/Skills"
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {

  return (
    <>
      <Header />
      <Introdcution />
      <Skills />
      <Projects />
      <Footer />
    </>
  )
}

export default App
