import Contact from './components/Contact'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'

function App() {
    return (    
        <div className="container">
            <Header />
            <main>
                <Hero />
                <Projects />
                <Skills />
            </main>
            <Contact />
        </div>
    )
}

export default App
