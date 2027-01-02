import { BsJavascript } from "react-icons/bs"
import { FaBootstrap, FaDocker, FaFigma, FaGitAlt, FaHtml5, FaLaravel, FaNodeJs, FaPhp, FaReact, FaSymfony } from "react-icons/fa"
import { FaCss } from "react-icons/fa6"
import { GrMysql } from "react-icons/gr"
import { RiTailwindCssFill } from "react-icons/ri"
import { SiSqlite } from "react-icons/si"
import { TbBrandVite } from "react-icons/tb"

function Skills() {
    return (
        <section id="skills" className="mx-auto max-w-7xl border-t border-line px-6 py-16">
            <h2 className="mb-8 text-3xl text-ink">Stack & outils de développement</h2>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="rounded-xl border border-line bg-white p-6 shadow-sm hover:border-accent">
                    <h3 className="text-xl text-ink">Back-end</h3>
                    <div className="mt-5 flex flex-wrap gap-5 text-3xl text-accent">
                        <FaPhp aria-label="PHP" />
                        <FaLaravel aria-label="Laravel" />
                        <FaSymfony aria-label="Symfony" />
                        <FaNodeJs aria-label="Node.js" />
                        <GrMysql aria-label="MySQL" />
                        <SiSqlite aria-label="SQLite" />
                    </div>
                </div>

                <div className="rounded-xl border border-line bg-white p-6 shadow-sm hover:border-accent">
                    <h3 className="text-xl text-ink">Front-end</h3>
                    <div className="mt-5 flex flex-wrap gap-5 text-3xl text-accent">
                        <FaHtml5 aria-label="HTML" />
                        <FaCss aria-label="CSS" />
                        <BsJavascript aria-label="JavaScript" />
                        <FaReact aria-label="React" />
                        <RiTailwindCssFill aria-label="Tailwind CSS" />
                        <FaBootstrap aria-label="Bootstrap" />
                    </div>
                </div>

                <div className="rounded-xl border border-line bg-white p-6 shadow-sm hover:border-accent">
                    <h3 className="text-xl text-ink">Outils</h3>
                    <div className="mt-5 flex flex-wrap gap-5 text-3xl text-accent">
                        <FaGitAlt aria-label="Git" />
                        <FaDocker aria-label="Docker" />
                        <TbBrandVite aria-label="Vite" />
                        <FaFigma aria-label="Figma" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Skills