import Header from './components/header/Header'
import Hero from './components/Hero/Hero'
import StackMarquee from './components/StackMarquee/StackMarquee'
import About from './components/About/About'
import Projetos from './components/projetos/Projetos'
import Contact from './components/Contact/Contact'
import BackToTop from './components/BackToTop/BackToTop'
function App() {
  return (
    <>
      <Header />
      <div className="homeScreen">
        <Hero />
        <StackMarquee />
      </div>
      <About />
      <Projetos />
      <Contact />
      <BackToTop />
    </>
  )
}

export default App
