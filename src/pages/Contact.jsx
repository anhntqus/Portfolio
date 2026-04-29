const Anh_Avatar_SRC = 'https://anhntqus.github.io/MyCV/ntqanh.jpg'

const contactMethods = [
    {
        title: 'Email',
        value: 'contact@anhntq.com',
        href: 'mailto: contact@anhntq.com',
        symbol: 'EM',
    },
    // {
    //     title: 'Phone',
    //     value: '+1 (512) 952-0894',
    //     href: 'tel:+15129520894',
    //     symbol: 'PH',
    // },
    {
        title: 'Location',
        value: 'Harrisburg, PA, USA',
        href: '#',
        symbol: 'LC',
    },
]

const socialLinks = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anh-ntq/', style: 'btn-primary' },
    { label: 'GitHub', href: 'https://github.com/anhntqus', style: 'btn-secondary' },
    { label: 'Meritpages', href: 'https://meritpages.com/anhntq', style: 'btn-success' },
]

function Contact() {
    return (
        <>
            <header id="top" className="cv-panel">
                <div className="container">
                    <div className="row align-items-center gy-4">
                        <div className="col-md-auto text-center text-md-start">
                            <img
                                className="cv-panel-avatar rounded-circle"
                                src={Anh_Avatar_SRC}
                                width="144"
                                height="144"
                                alt="Anh Nguyen"
                            />
                        </div>
                        <div className="col-md">
                            <p className="text-uppercase small text-white-50 mb-1 letter-spacing-1">
                                Portfolio
                            </p>
                            <h1 className="display-5 fw-bold mb-2">Anh Nguyen</h1>
                            <p className="lead text-white-75 mb-3">
                                Full-stack Developer | React, .NET & SQL - Delivering scalable Web and Windows applications for enterprise environments.
                            </p>

                            <div className="d-flex flex-wrap gap-2">
                                {socialLinks.map((link) => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className={`btn btn-sm ${link.style}`}
                                    >
                                        {link.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main>
                <section className="cv-section">
                    <div className="container">
                        <div className="row g-4">

                            <div className="col-lg-5">
                                <h2 className="cv-section-title">Contact information</h2>
                                <div className="d-grid gap-3 mb-4">
                                    {contactMethods.map((item) => (
                                        <a
                                            key={item.title}
                                            href={item.href}
                                            className="card cv-card border-0 shadow-sm text-decoration-none text-reset"
                                        >
                                            <div className="card-body d-flex align-items-center gap-3 p-4">
                                                <span className="badge text-bg-light border rounded-circle p-3 fw-semibold">
                                                    {item.symbol}
                                                </span>
                                                <div>
                                                    <p className="text-uppercase small text-secondary mb-1">{item.title}</p>
                                                    <p className="mb-0 fw-semibold">{item.value}</p>
                                                </div>
                                            </div>
                                        </a>
                                    ))}
                                </div>


                            </div>


                            <div className="col-lg-7">
                                <h2 className="cv-section-title">Send a message</h2>
                                {/* <div className="card cv-card border-0 shadow-sm"> */}
                                <div className="d-grid gap-3 mb-4">
                                    <div className="card-body p-4 p-md-5">
                                        <form>
                                            <div className="row g-3">
                                                <div className="col-md-6">
                                                    <label htmlFor="contactName" className="form-label">
                                                        Full name
                                                    </label>
                                                    <input id="contactName" type="text" className="form-control" placeholder="Your name" />
                                                </div>
                                                <div className="col-md-6">
                                                    <label htmlFor="contactEmail" className="form-label">
                                                        Email
                                                    </label>
                                                    <input
                                                        id="contactEmail"
                                                        type="email"
                                                        className="form-control"
                                                        placeholder="your-email@example.com"
                                                    />
                                                </div>
                                                <div className="col-12">
                                                    <label htmlFor="contactSubject" className="form-label">
                                                        Subject
                                                    </label>
                                                    <input
                                                        id="contactSubject"
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="How can I help?"
                                                    />
                                                </div>
                                                <div className="col-12">
                                                    <label htmlFor="contactMessage" className="form-label">
                                                        Message
                                                    </label>
                                                    <textarea
                                                        id="contactMessage"
                                                        className="form-control"
                                                        rows="6"
                                                        placeholder="Tell me about your inquiry..."
                                                    />
                                                </div>
                                                <div className="col-12 d-flex flex-wrap gap-2 pt-2">
                                                    <button type="submit" className="btn btn-primary px-4">
                                                        Send message
                                                    </button>
                                                    <button type="reset" className="btn btn-outline-secondary px-4">
                                                        Clear
                                                    </button>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>


                            </div>

                        </div>
                    </div>
                </section>

            </main>

            {/* Footer */}
            <footer className="cv-footer py-4">
                <div className="container text-center small">
                    <p className="mb-1">© {new Date().getFullYear()} Anh Nguyen. All rights reserved.</p>

                    <div className="d-flex justify-content-center gap-3 mt-2">
                        <a
                            href="https://www.linkedin.com/in/anh-ntq/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                            className="text-info"
                        >
                            <i className="bi bi-linkedin fs-5" aria-hidden="true" />
                        </a>
                        <a
                            href="https://github.com/anhntqus"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                            className="text-info"
                        >
                            <i className="bi bi-github fs-5" aria-hidden="true" />
                        </a>
                        <a
                            href="https://meritpages.com/anhntq"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Meritpages"
                            className="text-info"
                        >
                            <i className="bi bi-mortarboard-fill fs-5" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Contact
