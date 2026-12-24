import { useEffect, useState, type CSSProperties } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CHANNELS, formatChannelNumber } from '../channels';
import { COMPANIES, type Company } from '../experience';
import './Sidebar.css';

const CompanyIcon = ({ company, large = false }: { company: Company; large?: boolean }) => (
  <span
    className={`company-icon${large ? ' large' : ''}`}
    style={{ background: company.iconBackground }}
    aria-hidden="true"
  >
    <img src={company.logo} alt="" className={`company-logo ${company.logoFit}`} />
  </span>
);

const Sidebar = () => {
  const location = useLocation();
  const [open, setOpen] = useState<{ companyId: string; path: string } | null>(null);

  // The panel belongs to the channel it was opened on, so changing channels closes it.
  const openCompany =
    open?.path === location.pathname
      ? COMPANIES.find(company => company.id === open.companyId)
      : undefined;

  useEffect(() => {
    if (!openCompany) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openCompany]);

  const toggleCompany = (companyId: string) =>
    setOpen(openCompany?.id === companyId ? null : { companyId, path: location.pathname });

  return (
    <aside className="sidebar">
      <Link to="/" className="sidebar-brand" aria-label="Tshisau Musangu, home">
        <span className="sidebar-monogram" aria-hidden="true">TM</span>
        <span className="sidebar-brand-text">
          <span className="sidebar-name">Tshisau Musangu</span>
          <span className="sidebar-tagline">Software &amp; data engineer</span>
        </span>
      </Link>

      <nav className="sidebar-section" aria-label="Channels">
        <p className="sidebar-label">Channels</p>
        <ul>
          {CHANNELS.map(channel => (
            <li key={channel.path}>
              <NavLink
                to={channel.path}
                end
                className={({ isActive }) => `sidebar-item${isActive ? ' active' : ''}`}
                aria-label={channel.label}
                title={channel.label}
              >
                <span className="sidebar-item-number">{formatChannelNumber(channel.number)}</span>
                <span className="sidebar-text">{channel.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-section">
        <p className="sidebar-label">Work history</p>
        <ul>
          {COMPANIES.map(company => (
            <li key={company.id}>
              <button
                type="button"
                className="sidebar-item"
                aria-expanded={openCompany?.id === company.id}
                aria-controls="company-panel"
                aria-label={`${company.name} work history`}
                title={company.name}
                onClick={() => toggleCompany(company.id)}
              >
                <CompanyIcon company={company} />
                <span className="sidebar-text">
                  {company.shortName}
                  <span className="sidebar-item-detail">{company.period}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {openCompany && (
        <>
          <div className="company-backdrop" onClick={() => setOpen(null)} aria-hidden="true" />
          <section
            key={openCompany.id}
            id="company-panel"
            className="company-panel"
            aria-labelledby="company-panel-title"
            style={{ '--company-color': openCompany.color } as CSSProperties}
          >
            <header className="company-panel-header">
              <CompanyIcon company={openCompany} large />
              <div>
                <h2 id="company-panel-title">{openCompany.name}</h2>
                <p>
                  {[openCompany.location, openCompany.period].filter(Boolean).join(' · ')}
                </p>
              </div>
              <button
                type="button"
                className="company-panel-close"
                onClick={() => setOpen(null)}
                aria-label="Close work history"
              >
                ×
              </button>
            </header>

            <ol className="company-roles">
              {openCompany.roles.map(role => (
                <li key={role.title} className="company-role">
                  <div className="company-role-head">
                    <h3>{role.title}</h3>
                    <span className="company-role-period">{role.period}</span>
                  </div>
                  {role.highlights.length > 0 && (
                    <ul>
                      {role.highlights.map(highlight => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </section>
        </>
      )}
    </aside>
  );
};

export default Sidebar;
