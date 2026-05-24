const Anh_Avatar_SRC = "https://anhntqus.github.io/MyCV/ntqanh.jpg";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/anh-ntq/",
    style: "btn-primary",
    icon: "bi-linkedin",
  },
  {
    label: "GitHub",
    href: "https://github.com/anhntqus",
    style: "btn-secondary",
    icon: "bi-github",
  },
  {
    label: "Meritpages",
    href: "https://meritpages.com/anhntq",
    style: "btn-success",
    icon: "bi-mortarboard-fill",
  },
];

const experiences = [
  {
    company: "Amazon",
    companyIconSrc: "/amazon.png",
    title: "Associate in Transportation Operations Management",
    location: "Carlisle, PA, U.S.",
    years: "2022 - Present",
    period: "August 2022 - Present",
    highlights: [
      "Lead yard and dock operations in a high-volume logistics environment, ensuring zero-defect trailer movements and maximized building workflow.",
      "Coordinate daily scheduling and communication with internal transportation teams and external carriers to maintain on-time departures.",
      "Enforce strict Department of Transportation (DOT) regulations, including vehicle weight, size, route designations, and compliance auditing.",
      "Promote a zero-accident culture by auditing safety compliance for all vendors, drivers, and senior team members operating within the yard.",
    ],
  },
  {
    company: "Amazon",
    companyIconSrc: "/amazon.png",
    title: "Learning Ambassador & Warehouse Associate",
    location: "Carlisle, PA, U.S.",
    years: "2020 - 2022",
    period: "November 2020 - August 2022",
    highlights: [
      "Selected as a Learning Ambassador based on exceptional performance to onboard, train, and mentor new hires on warehouse technologies and safety protocols.",
      "Developed and delivered hands-on coaching materials, resulting in a zero-error rate and significantly improved productivity for the peak-season team.",
    ],
  },
  {
    company: "Mankichi Software",
    companyIconSrc: "/mankichi.jpg",
    title: "Software Engineer",
    location: "Ho Chi Minh City, Vietnam",
    years: "2010 - 2017",
    period: "July 2010 - March 2017",
    highlights: [
      "Designed and developed the MGA Enterprise Solution from scratch, which became one of the company's three flagship products sold internationally(Vietnam, Thailand, Myanmar).",
      "Engineered automated code generation utilities for SQL Stored Procedures and Data Access Layers, reducing development time by 30%.",
      "Built a custom high-performance UI library by refactoring Infragistics controls, which was adopted as the standard across multiple development teams.",
      "Provided technical consultation and on-site deployment, including configuring SQL Server and integrating physical hardware (biometric scanners) with central payroll systems.",
      "Developed and maintained robust Human Resource software, serving major Japanese clients including Toyota, Shiseido, Kubota, Rohto, and Kumon.",
      "Spearheaded the full development lifecycle from requirements gathering to deployment, ensuring successful project delivery and client satisfaction.",
      "Engineered and optimized database systems using SQL Server for high-performance data operations.",
      "Managed end-to-end software and systems implementation for enterprise clients, including on-site deployment.",
      "Configured and integrated on-site client networks to enable data transfer from physical devices (fingerprint scanners, card readers) to central servers for HR/payroll systems.",
      "Installed and maintained SQL Server on client servers, ensuring secure data storage and seamless connectivity.",
      "Provided technical consultation to clients on network setup and hardware requirements to optimize system performance.",
    ],
  },
  {
    company: "HQSoft",
    companyIconSrc: "/hqsoft.png",
    title: "Software Engineer",
    location: "Ho Chi Minh City, Vietnam",
    years: "2007 - 2010",
    period: "May 2007 - July 2010",
    highlights: [
      "Built and deployed mission-critical Accounting and Sales software for enterprise clients, including NYK Line and Castrol.",
      "Managed the entire software stack, ensuring seamless integration and functionality.",
      "Traveled to client sites to install software on their network servers and troubleshoot any software or hardware-related issues.",
    ],
  },
];

function Experience() {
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
                Full-stack Developer | React, .NET & SQL - Delivering scalable
                Web and Windows applications for enterprise environments.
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
              <p className="text-uppercase small text-white-50 mb-1 letter-spacing-1">
                Professional Experience
              </p>
              <h2 className="h3 mb-2">Career Journey</h2>
              <p className="text-white-75 mb-0">
                Experienced in supporting large-scale operations and building
                reliable software systems for diverse organizations over the
                last ten years.
              </p>
            </div>

            <div className="row g-4">
              {experiences.map((experience) => (
                <div
                  key={`${experience.company}-${experience.period}`}
                  className="col-12"
                >
                  <article className="cv-card border-0 shadow-sm h-100 p-4 p-md-5">
                    <div className="d-flex flex-column flex-md-row justify-content-between gap-3 mb-3">
                      <div>
                        <h3 className="h5 mb-1 d-flex align-items-center gap-2">
                          <img
                            src={experience.companyIconSrc}
                            width="22"
                            height="22"
                            alt={experience.company}
                            style={{ objectFit: "contain" }}
                          />
                          <span>{experience.company}</span>
                        </h3>
                        <p className="mb-1 text-white-75 fw-semibold">
                          {experience.title}
                        </p>
                        <p className="mb-0 text-white-75 small">
                          {experience.location}
                        </p>
                      </div>
                      <p className="mb-0 text-white-75 small fw-semibold">
                        {experience.period}
                      </p>
                    </div>

                    <ul className="mb-0 ps-3">
                      {experience.highlights.map((highlight) => (
                        <li key={highlight} className="mb-2 text-white-75">
                          {highlight}
                        </li>
                      ))}
                    </ul>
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
          <p className="mb-1">
            © {new Date().getFullYear()} Anh Nguyen. All rights reserved.
          </p>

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
  );
}

export default Experience;
