const Anh_Avatar_SRC = 'https://anhntqus.github.io/MyCV/ntqanh.jpg'

const socialLinks = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anh-ntq/', style: 'btn-primary', icon: 'bi-linkedin' },
    { label: 'GitHub', href: 'https://github.com/anhntqus', style: 'btn-secondary', icon: 'bi-github' },
    { label: 'Meritpages', href: 'https://meritpages.com/anhntq', style: 'btn-success', icon: 'bi-mortarboard-fill' },
]

const projects = [
    {
        name: 'MGA - Enterprise Solutions',
        category: 'Desktop',
        status: 'Completed',
        highlights: [
            'It is a privilege to see the system architecture I designed from the ground up evolve into a trusted foundation for major global enterprises like Toyota, Kubota and Shiseido.',
            'Flagship achievement: developed and launched MGA, which became one of three main software products sold by Mankichi Software Vietnam.',
            'Successfully deployed across multiple international markets, including Vietnam, Thailand, and Myanmar.',
            'Secured adoption by major Japanese corporations including Toyota, Kumon, Rohto, Shiseido, and Kubota.',
        ],
        technologies: ['C#.NET', 'Infragistics', 'Crystal Report', 'SQL Server'],
    },
    {
        name: 'eBiz - Accounting & Finance System',
        category: 'Desktop',
        status: 'Completed',
        highlights: [
            'Collaborated directly with HQSoft leadership and FPT Software to deliver a high-precision accounting and customer debt management solution.',
            'Engineered core financial modules for NYK Line Vietnam, ensuring seamless handling of complex logistics-based payment workflows.',
            'Integrated advanced UI frameworks and reporting engines to provide robust, enterprise-grade financial documentation.',
            'Successfully contributed to a strategic partnership project, meeting the rigorous operational standards of a global shipping leader.',
        ],
        technologies: ['C#.NET', 'Infragistics', 'Crystal Report', 'SQL Server'],
    },
    {
        name: 'EIMS - Employee Information Management System',
        category: 'Web App',
        status: 'In Development',
        demoUrl: 'https://anhntq.me',
        highlights: [
            'Coursework project (WEB 268 at HACC) focused on the development of a modern employee data management system.',
            'Demonstrated proficiency in full-stack web development principles and responsive design.',
        ],
        technologies: ['ReactJS', 'Material UI', 'ASP.NET Core Web API', 'SQL Server', 'Microsoft Azure Services', 'Azure SQL Database'],
    },

    {
        name: 'IWLink - Intelligent Work Link',
        category: 'Web App',
        status: 'In Development',
        demoUrl: 'https://anhntqus.github.io/IWLink/',
        highlights: [
            'Developing a modular, enterprise-grade HR, Timekeeping, and Payroll management system to showcase modern full-stack capabilities.',
            'Designed a scalable architecture using ReactJS and Material UI for the frontend, with ASP.NET Core Web API and SQL Server for the backend.',
            'Employs Stored Procedures for high-performance database operations and efficient system processing.',
        ],
        technologies: ['ReactJS', 'Material UI', 'ASP.NET Core Web API', '.NET 8', 'SQL Server'],
    },

    {
        name: 'Enterprise Systems Integration & Mobile (ESIM)',
        category: 'Mobile',
        status: 'Completed',
        highlights: [
            'Developed a dedicated Android application integrated with the main ESIM Sales Management system so field staff could create orders remotely.',
            'Ensured reliable data synchronization between the mobile frontend and centralized sales database.',
        ],
        technologies: ['Java', 'Android Studio', 'ASP.NET API'],
    },
    {
        name: 'MMF - Manage Maintenance Facilities',
        category: 'Desktop',
        status: 'Completed',
        highlights: [
            'Developed a complete solution for equipment management, maintenance scheduling, and stock-taking.',
            'Included components for both PC desktops and Windows Mobile/CE devices, demonstrating cross-platform systems integration.',
        ],
        technologies: ['C#.NET', 'Infragistics', 'Crystal Report', 'SQL Server'],
    },
    {
        name: 'IUH Network Architecture Design',
        category: 'Network',
        status: 'Academic Project',
        highlights: [
            'Academic project involving complete network infrastructure design for a small corporate environment.',
            'Designed and configured critical services including Primary Domain Controller, DHCP, and DNS for the internal phqa.com domain.',
            'Established routing, firewall (FWNAT), NAT, Proxy, and VPN services to secure and manage external access.',
            'Configured a public-facing WEB/IIS and email server to host multiple domains and services.',
        ],
        technologies: ['Windows Server Networking', 'DNS', 'DHCP', 'Routing', 'Firewall/NAT'],
    },
    {
        name: 'Advanced Tic-Tac-Toe Game',
        category: 'Web App',
        status: 'Academic Project',
        highlights: [
            'Academic project (WEB 240) demonstrating sophisticated game logic and algorithm design.',
            'Built a highly competitive AI player using an optimal pathfinding algorithm (Minimax-style decision logic) rather than random selection.',
            'Showcases strong JavaScript proficiency for complex frontend logic and game state management.',
        ],
        technologies: ['JavaScript', 'HTML5', 'Advanced Game Algorithms'],
    },
    {
        name: 'Dynamic To-Do List Application',
        category: 'Web App',
        status: 'Academic Project',
        highlights: [
            'Practical web application project (WEB 240) focused on full-stack data handling in a modern environment.',
            'Implemented a responsive user interface with Bootstrap 5 for optimal display across devices.',
            'Managed persistent data storage and retrieval using SQLite integrated through JavaScript.',
        ],
        technologies: ['HTML', 'Bootstrap 5', 'JavaScript', 'SQLite'],
    },
]

function Project() {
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
                                        <i className={`bi ${link.icon} me-2`} aria-hidden="true" />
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
                        <div className="mb-4">
                            <h2 className="h3 mb-2">Selected Work</h2>
                            <p className="text-white-75 mb-0">
                                A portfolio of enterprise, academic, and product-focused projects across web, desktop, mobile, and network systems.
                            </p>
                        </div>

                        <div className="row g-4">
                            {projects.map((project) => (
                                <div key={project.name} className="col-12">
                                    <article className="cv-card border-0 shadow-sm h-100 p-4 p-md-5">
                                        <div className="d-flex flex-column flex-md-row justify-content-between gap-3 mb-3">
                                            <div>
                                                <h3 className="h5 mb-1">{project.name}</h3>
                                                <p className="mb-0 text-white-75 small">
                                                    {project.category} • {project.status}
                                                </p>
                                            </div>
                                            {project.demoUrl ? (
                                                <a
                                                    href={project.demoUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="btn btn-sm btn-secondary align-self-start"
                                                >
                                                    <i className="bi bi-box-arrow-up-right me-2" aria-hidden="true" />
                                                    View Demo
                                                </a>
                                            ) : null}
                                        </div>

                                        <ul className="mb-3 ps-3">
                                            {project.highlights.map((highlight) => (
                                                <li key={highlight} className="mb-2 text-white-75">
                                                    {highlight}
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="d-flex flex-wrap gap-2">
                                            {project.technologies.map((tech) => (
                                                <span key={tech} className="badge text-bg-secondary">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </article>
                                </div>
                            ))}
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

export default Project
