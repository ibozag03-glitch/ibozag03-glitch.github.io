import { Link } from "react-router"

function ProjectCard({ project }) {
    return (
        <article
            className={`rounded-xl border border-line bg-white p-6 shadow-sm
                ${project.featured ? "order-first md:col-span-2 lg:col-span-3" : ""}`}
        >
            <div className={project.featured ? "grid gap-8 md:grid-cols-2" : "h-full"}>
                <div className="flex h-full flex-col">
                    <div className="flex items-start justify-between gap-3">
                        <h3 className="text-xl font-bold text-ink">
                            {project.name}
                        </h3>
                        <span className="rounded-full bg-page px-3 py-1 text-xs text-muted">
                            {project.state}
                        </span>
                    </div>

                    <p className="mt-3 text-muted">{project.description}</p>
                    <p className="mt-4 font-mono text-sm text-muted">{project.tech}</p>

                    {project.link && (
                        <Link
                            to={project.link}
                            className="mt-4 self-start rounded-lg bg-accent px-4 py-2 font-medium text-white hover:bg-accent-dark"
                        >
                            Visiter {project.name}
                        </Link>
                    )}
                    <a
                        href={project.url}
                        className="mt-auto self-start pt-6 font-medium text-s text-accent hover:text-accent-dark"
                    >
                        Voir le code sur GitHub
                    </a>
                </div>

                {project.featured && (
                    <div className="flex min-h-64 min-w-0 items-center justify-center overflow-hidden rounded-lg bg-line text-muted">
                        {project.image ? (
                            <img className="h-auto max-h-96 w-full object-contain" src={project.image} alt={`${project.name} Home page`} />
                            ) : (`${project.name} bientôt disponible`
                        )}
                    </div>
                )}
            </div>
        </article>
    )
}

export default ProjectCard