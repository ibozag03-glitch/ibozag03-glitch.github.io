import Contact from './components/Contact'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'

function App() {
    return (    
        <div className="mx-auto max-w-6xl px-6">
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
