function Contact() {
    return (
        <footer id="contact" className="border-t border-line mx-auto max-w-7xl px-6 py-16">
            <div className="grid gap-10 md:grid-cols-2">
                <div>
                    <h2 className="text-3xl text-ink">Me contacter</h2>
                    <p className="mt-4 text-muted">
                        Je suis à votre écoute pour échanger sur un projet technique
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                        <p className="font-medium text-ink">ibozag@gmail.com</p>
                        <button 
                            type="button" 
                            className="rounded-lg border border-line bg-white 
                                px-3 py-1 text-sm text-accent hover:border-accent"
                        >
                            copier
                        </button>
                    </div>
                </div>
                <div>
                    <form action="mailto:example@gmail.com" method="post" 
                        className="flex flex-col gap-4 rounded-xl border border-line bg-white p-6 shadow-sm hover:border-accent">
                        <div>
                            <label htmlFor="visitorName" className="mb-1 block font-medium text-ink">
                                Votre nom
                            </label>
                            <input 
                                type="text" 
                                name="visitorName" 
                                id="visitorName" 
                                placeholder=""
                                className="w-full rounded-lg border border-line px-3 py-2 focus:outline-2 focus:outline-accent" 
                            />
                        </div>
                        <div>
                            <label htmlFor="visitorEmail" className="mb-1 block font-medium text-ink">
                                Email
                            </label>
                            <input 
                                type="email" 
                                name="visitorEmail" 
                                id="visitorEmail"
                                placeholder="contact@example.com"
                                className="w-full rounded-lg border border-line px-3 py-2 focus:outline-2 focus:outline-accent" 
                            />
                        </div>
                        <div>
                            <label htmlFor="visitorMessage" className="mb-1 block font-medium text-ink">
                                Message
                            </label>
                            <textarea 
                                name="visitorMessage" 
                                id="visitorMessage" 
                                rows={2} 
                                placeholder="Proposer un projet ou un partenariat :)"
                                className="w-full rounded-lg border border-line px-3 py-2 
                                    focus:outline-2 focus:outline-accent"
                            />
                        </div>
                        <button type="submit" className="rounded-lg border border-line bg-ink 
                                px-3 py-1 text-sm text-white hover:border-white"
                        >
                            Envoyer le message
                        </button>
                    </form>
                </div>
            </div>
        </footer>
    )
}

export default Contact