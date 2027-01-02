import { projects } from "../data/projects"
import ProjectCard from "./ProjectCard"

function Projects() {
    return (
        <section id="projects" className="mx-auto max-w-7xl border-t border-line px-6 py-16">
            <h2 className="mb-8 text-3xl text-ink">Mes projets</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </section>
    )
}

export default Projects