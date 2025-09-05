// src/components/OrganisationsDirectory.jsx
import React, { useState } from "react";
import {
  FaBuilding,
  FaDiscord,
  FaGithub,
  FaLinkedin,
  FaUserCircle,
} from "react-icons/fa";
import { FiSearch } from "react-icons/fi";

const OrganisationsDirectory = () => {
  const [detailedView, setDetailedView] = useState(false);
  const [openTasksOnly, setOpenTasksOnly] = useState(false);
  const [techFilters, setTechFilters] = useState({
    Python: false,
    React: false,
  });
  const [selectedOrg, setSelectedOrg] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const organisations = [
    {
      name: "xyz.inc",
      description: "Short Description on the organisation",
      domain: "Fintech",
      type: "NGO",
      techNeed: "Python",
      openTasks: 3,
      creationDate: "2025/03/03",
      image: "https://via.placeholder.com/150?text=XYZ",
      projects: [
        {
          name: "Project Alpha",
          description: "Short Description......",
          domain: "Fintech",
          techNeed: "Python",
          status: "Open",
          creationDate: "2025/03/03",
        },
        {
          name: "Project Beta",
          description: "Short Description......",
          domain: "Fintech",
          techNeed: "Python",
          status: "Closed",
          creationDate: "2025/03/03",
        },
      ],
    },
    {
      name: "abc.co",
      description: "Another organisation short description",
      domain: "Fintech",
      type: "Govt.",
      techNeed: "React",
      openTasks: 0,
      creationDate: "2025/03/03",
      image: "https://via.placeholder.com/150?text=ABC",
      projects: [
        {
          name: "Project Gamma",
          description: "Healthcare-related project...",
          domain: "Healthcare",
          techNeed: "React",
          status: "Open",
          creationDate: "2025/03/03",
        },
      ],
    },
  ];

  // Filtering logic
  const filteredOrgs = organisations.filter((org) => {
    if (openTasksOnly && org.openTasks === 0) return false;
    const activeTechs = Object.keys(techFilters).filter((t) => techFilters[t]);
    if (activeTechs.length > 0 && !activeTechs.includes(org.techNeed))
      return false;
    if (
      searchTerm &&
      !org.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !org.description.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !org.domain.toLowerCase().includes(searchTerm.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <>
      {/* ===== Top Navbar ===== */}
      <nav className="top-navbar">
        <div className="nav-left">
          <FaBuilding className="logo" />
          <div className="brand">
            <h2>
              CODE 4 <span>GovTech</span>
            </h2>
            <p>Building Digital Public Goods</p>
          </div>
        </div>

        <div className="nav-center">
          <button>Projects</button>
          <button>Members</button>
          <button>Organisations</button>
          <button>Dashboards</button>
          <button>Documentation</button>
          <button>Discord</button>
        </div>

        <div className="nav-right">
          <FaUserCircle className="user-icon" />
          <button>Adam..</button>
        </div>
      </nav>

      {/* ===== Page Layout ===== */}
      <div className="org-directory">
        {/* Sidebar */}
        {!selectedOrg && (
          <div className="sidebar">
            <h2>Organisations Directory</h2>
            <div className="filter-box">
              <h3>Browse By</h3>
              <ul>
                <li>
                  <strong>Program 1</strong>
                </li>
                <li>Program 2</li>
                <li>Program 3</li>
              </ul>

              <h3>Domain</h3>
              <p>
                Fintech <span className="tag">101 Orgs</span>
              </p>
              <p>
                Healthcare <span className="tag">541 Orgs</span>
              </p>

              <h3>Type</h3>
              <p>
                NGO <span className="tag">51 Orgs</span>
              </p>
              <p>
                Govt. <span className="tag">31 Orgs</span>
              </p>
            </div>

            <div className="filter-box">
              <h3>Filter By</h3>
              <div className="filter-item">
                <span>Open Tasks</span>
                <div
                  className={`toggle-switch ${openTasksOnly ? "active" : ""}`}
                  onClick={() => setOpenTasksOnly(!openTasksOnly)}
                >
                  <div className="toggle-knob"></div>
                </div>
              </div>

              <h4>Tech Need</h4>
              <hr />
              {Object.keys(techFilters).map((tech) => (
                <div key={tech} className="filter-item">
                  <span className="tech-label">{tech}</span>
                  <div
                    className={`toggle-switch ${
                      techFilters[tech] ? "active" : ""
                    }`}
                    onClick={() =>
                      setTechFilters({
                        ...techFilters,
                        [tech]: !techFilters[tech],
                      })
                    }
                  >
                    <div className="toggle-knob"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="main-content">
          {!selectedOrg ? (
            <>
              <div className="header-row">
                <h3>Organisations in Category</h3>
                <div className="search-box">
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <button>
                    <FiSearch />
                  </button>
                </div>
                <div className="detailed-view">
                  <span>Detailed View</span>
                  <div
                    className={`toggle-switch ${detailedView ? "active" : ""}`}
                    onClick={() => setDetailedView(!detailedView)}
                  >
                    <div className="toggle-knob"></div>
                  </div>
                </div>
              </div>

              {!detailedView ? (
                <table className="org-table">
                  <thead>
                    <tr>
                      <th>Org Name</th>
                      <th>Short Description</th>
                      <th>Domain</th>
                      <th>Creation Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrgs.map((org, i) => (
                      <tr key={i} onClick={() => setSelectedOrg(org)}>
                        <td>{org.name}</td>
                        <td>{org.description}</td>
                        <td>
                          <span className="tag">{org.domain}</span>
                        </td>
                        <td>
                          <em>{org.creationDate}</em>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="detailed-cards">
                  {filteredOrgs.map((org, i) => (
                    <div
                      key={i}
                      className="org-card"
                      onClick={() => setSelectedOrg(org)}
                    >
                      <div className="card-header">
                        <strong>{org.name}</strong>
                        <span>
                          Creation Date <em>{org.creationDate}</em>
                        </span>
                      </div>
                      <p>{org.description}</p>
                      <div className="card-tags">
                        <span>
                          Domain <span className="tag">{org.domain}</span>
                        </span>
                        <span>
                          Type <span className="tag">{org.type}</span>
                        </span>
                        <span>
                          Tech Need <span className="tag">{org.techNeed}</span>
                        </span>
                        <span>
                          Open Tasks: <strong>{org.openTasks}</strong>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* <div className="pagination">&lt;&lt; 50 - 60 of 500 &gt;&gt;</div> */}
            </>
          ) : (
            <div className="org-detail-flex">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <button className="back-btn" onClick={() => setSelectedOrg(null)}>
                  ← Back
                </button>
                <img src={require('../assets/fingerprint.jpg')} alt="Fingerprint" style={{ width: '220px', height: '220px', borderRadius: '16px', boxShadow: '2px 2px 0 #000', marginLeft: 'auto' }} />
              </div>

              <div className="org-detail-container">
                {/* Right Content */}
                <div className="org-detail-right">
                  <h2>{selectedOrg.name}</h2>
                  <p>{selectedOrg.description}</p>
                  <div className="card-tags">
                    <span>
                      Domain <span className="tag">{selectedOrg.domain}</span>
                    </span>
                    <span>
                      Type <span className="tag">{selectedOrg.type}</span>
                    </span>
                  </div>

                  <div className="filter-projects-container">
                    {/* Filter Box */}
                    <div className="filter-box inline small">
                      <h3>Filter By</h3>
                      <div className="filter-item">
                        <span>Open Tasks</span>
                        <div
                          className={`toggle-switch ${
                            openTasksOnly ? "active" : ""
                          }`}
                          onClick={() => setOpenTasksOnly(!openTasksOnly)}
                        >
                          <div className="toggle-knob"></div>
                        </div>
                      </div>

                      <h4>Tech Need</h4>
                      <hr />
                      {Object.keys(techFilters).map((tech) => (
                        <div key={tech} className="filter-item">
                          <span className="tech-label">{tech}</span>
                          <div
                            className={`toggle-switch ${
                              techFilters[tech] ? "active" : ""
                            }`}
                            onClick={() =>
                              setTechFilters({
                                ...techFilters,
                                [tech]: !techFilters[tech],
                              })
                            }
                          >
                            <div className="toggle-knob"></div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Projects + Image */}
                    <div className="projects-with-image">
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                        <div className="org-image-top-right">
                          {/* Removed xyz.inc image from here */}
                        </div>
                        <div className="projects-side" style={{ flex: 1 }}>
                          {selectedOrg.projects.map((proj, i) => (
                            <div key={i} className="org-card">
                              <div className="card-header">
                                <strong>{proj.name}</strong>
                                <span>
                                  Creation Date <em>{proj.creationDate}</em>
                                </span>
                              </div>
                              <p>{proj.description}</p>
                              <div className="card-tags">
                                <span>
                                  Domain <span className="tag">{proj.domain}</span>
                                </span>
                                <span>
                                  Tech Need{" "}
                                  <span className="tag">{proj.techNeed}</span>
                                </span>
                                <span>Status: {proj.status}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <footer className="footer">
        <a href="#">
          <FaDiscord />
        </a>
        <a href="#">
          <FaGithub />
        </a>
        <a href="#">
          <FaLinkedin />
        </a>
      </footer>

      <style>{`
        body { margin: 0; font-family: "Comic Sans MS", "Patrick Hand", cursive; background: #f8f9fa; }
        .top-navbar { display: flex; justify-content: space-between; align-items: center; border: 2px solid #000; border-radius: 12px; margin: 10px; padding: 10px 20px; background: #fff; box-shadow: 3px 3px 0 #000; }
        .nav-left { display: flex; align-items: center; gap: 10px; }
        .logo { font-size: 28px; color: #333; }
        .brand h2 { margin: 0; font-size: 18px; color: #444; }
        .brand span { color: #d4a017; }
        .brand p { margin: 0; font-size: 12px; color: #777; }
        .nav-center button { margin: 0 5px; border: 2px solid #000; border-radius: 10px; padding: 5px 12px; background: #fff; box-shadow: 2px 2px 0 #000; cursor: pointer; font-weight: bold; }
        .nav-right { display: flex; align-items: center; gap: 8px; }
        .user-icon { font-size: 28px; color: #333; }
        .nav-right button { border: 2px solid #000; border-radius: 10px; padding: 5px 10px; background: #fff; box-shadow: 2px 2px 0 #000; cursor: pointer; }

        .org-directory { display: flex; padding: 20px; }
        .sidebar { width: 250px; border: 2px solid #000; border-radius: 12px; padding: 15px; box-shadow: 3px 3px 0 #000; background: #fff; display: flex; flex-direction: column; gap: 15px; }
        .filter-box { border: 2px solid #000; border-radius: 10px; padding: 10px; box-shadow: 2px 2px 0 #000; margin-bottom: 15px; }
        .filter-box.inline { margin-top: 15px; }
        .filter-box.inline.small { width: 200px; }
        .filter-item { display: flex; justify-content: space-between; align-items: center; margin: 6px 0; }
        .tech-label { background: #ddd; padding: 2px 8px; border-radius: 8px; font-weight: bold; }
        .tag { display: inline-block; background: #ddd; padding: 2px 8px; border-radius: 10px; margin-left: 5px; font-size: 12px; font-weight: bold; }

        .main-content { flex: 1; margin-left: 20px; border: 2px solid #000; border-radius: 12px; padding: 15px; box-shadow: 3px 3px 0 #000; background: #fff; display: flex; flex-direction: column; }
        .header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; }
        .search-box { display: flex; border: 2px solid #000; border-radius: 10px; overflow: hidden; }
        .search-box input { border: none; padding: 5px; outline: none; }
        .search-box button { border: none; background: #eee; padding: 5px 10px; cursor: pointer; display: flex; align-items: center; }
        .detailed-view { display: flex; align-items: center; gap: 10px; }

        .toggle-switch { width: 40px; height: 20px; border-radius: 20px; background: #ccc; position: relative; cursor: pointer; transition: background 0.3s ease; }
        .toggle-switch.active { background: #007bff; }
        .toggle-knob { width: 16px; height: 16px; border-radius: 50%; background: #fff; position: absolute; top: 2px; left: 2px; transition: left 0.3s ease; }
        .toggle-switch.active .toggle-knob { left: 22px; }

        .org-table { width: 100%; border-collapse: collapse; margin-bottom: 5px; }
        .org-table th, .org-table td { border-bottom: 1px solid #000; padding: 8px; text-align: left; }
        .org-table th { border-bottom: 2px solid #007bff; }
        .org-table tr:hover { background: #f1f1f1; cursor: pointer; }

        .detailed-cards { display: flex; flex-direction: column; gap: 15px; }
        .org-card { border: 2px solid #000; border-radius: 12px; padding: 12px; box-shadow: 2px 2px 0 #000; background: #fff; cursor: pointer; }
        .org-card .card-header { display: flex; justify-content: space-between; font-weight: bold; border-bottom: 2px solid #007bff; margin-bottom: 8px; }
        .org-card .card-tags { display: flex; gap: 15px; flex-wrap: wrap; margin-top: 8px; }

        .org-detail-flex { display: flex; flex-direction: column; gap: 15px; }
        .back-btn { border: 2px solid #000; background: #fff; border-radius: 8px; padding: 6px 12px; cursor: pointer; margin-bottom: 10px; box-shadow: 2px 2px 0 #000; font-weight: bold; }

        .org-detail-container { display: flex; flex-direction: column; gap: 20px; }
        .org-detail-right { display: flex; flex-direction: column; gap: 15px; }

        .filter-projects-container { display: flex; gap: 20px; align-items: flex-start; }
        .projects-with-image { display: flex; flex-direction: column; gap: 10px; flex: 1; }
        .org-image-top-right { align-self: flex-end; margin-bottom: 10px; }
        .org-image-top-right img { width: 120px; border-radius: 12px; border: 2px solid #000; box-shadow: 2px 2px 0 #000; }
        .projects-side { display: flex; flex-direction: column; gap: 15px; }

        footer.footer { display: flex; justify-content: center; gap: 15px; margin-top: 20px; }
        footer.footer a { font-size: 24px; color: #333; }
      `}</style>
    </>
  );
};

export default OrganisationsDirectory;
