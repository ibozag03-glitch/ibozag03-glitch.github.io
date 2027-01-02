function Header() {
    return (
        <header className="border-b sticky top-0 border-line bg-page">
            <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
                <span className="logo">
                    <a className="font-heading text-xl font-bold text-ink" href={"#ibozag"}>
                        ibozag
                    </a>
                </span>
                <ul className="flex flex-wrap gap-6 text-sm font-medium text-muted">
                    <a className="hover:text-accent" href={"#projects"}>Projets</a>
                    <a className="hover:text-accent" href={"#skills"}>Compétences</a>
                    <a className="hover:text-accent" href={"#contact"}>Contact</a>
                </ul>
            </nav>
        </header>
    )
}

export default Header