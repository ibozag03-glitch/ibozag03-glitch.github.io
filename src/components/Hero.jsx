function Hero() {
    return (
        <section id="ibozag" className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
            <div>
                <h1 className="text-4xl font-bold text-ink md:text-6xl">
                    ibozag, développeur web full-stack
                </h1>
                <p className="mt-4 text-lg text-muted">
                    Je suis développeur web full-stack et j'aime programmer. Mon objectif est d'apprendre et de créer des applications utiles au quotidien.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                    <a className="rounded-lg bg-accent px-5 py-3 font-medium text-white hover:bg-accent-dark" href={"#projects"}>
                        Voir mes projets
                    </a>
                    <a className="rounded-lg border border-line bg-white px-5 py-3 font-medium text-ink hover:border-accent hover:text-accent" href={"https://github.com/ibozag03-glitch"}>
                        GitHub
                    </a>
                </div>
            </div>
            <pre className="overflow-x-auto rounded-xl bg-ink p-6 font-mono text-sm leading-relaxed text-white">
{`GET /api/developer
200 OK
{
    "name": ibozag,
    "role": full-stack developer,
    "stack": [
        "Laravel", "ReactJS", "Symfony", 
        "Node.js", "JavaScript", "Tailwind"
    ],
    "building": "NigerShop"
}`}
            </pre>
        </section>
    )
}

export default Hero