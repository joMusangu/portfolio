import { Link } from 'react-router-dom';
import { COMPANIES } from '../experience';
import './LandingPage.css';

const INTERESTS = [
  {
    title: 'Full-Stack Dev',
    description:
      'Modern web applications built with React, Next.js, Django, and Python. From academic management systems to movie reservation apps.',
  },
  {
    title: 'Machine Learning',
    description:
      'Data science and ML projects using Python, scikit-learn, XGBoost, and MLflow. Including Premier League title prediction models.',
  },
  {
    title: 'Tools & Automation',
    description:
      'Python utilities and automation tools. Barcode scanners, inventory management, and efficiency-improving solutions.',
  },
  {
    title: 'Forward Deployed Engineering',
    description:
      'Working directly alongside customers to understand their problems, then building and shipping tailored software that fits how they actually work.',
  },
  {
    title: 'Consulting',
    description:
      'Helping teams turn business needs into clear technical plans, from scoping the problem to recommending the right tools and architecture.',
  },
];

const HIGHLIGHTS = ['Full-stack', 'Data engineering', 'Texas Tech CS'];

const PlayIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M3 1.8v10.4a.6.6 0 0 0 .9.5l8.4-5.2a.6.6 0 0 0 0-1L3.9 1.3a.6.6 0 0 0-.9.5Z" fill="currentColor" />
  </svg>
);

const LandingPage = () => {
  const current = COMPANIES.at(0);
  const currentRole = current?.roles.at(0);

  return (
    <div className="home">
      <section className="home-hero container">
        {current && currentRole && (
          <div className="home-now">
            <img src={current.logo} alt="" className="home-now-logo" />
            <span>
              Currently <strong>{currentRole.title}</strong> at {current.shortName}
            </span>
          </div>
        )}

        <h1 className="home-title">Tshisau Musangu</h1>

        <ul className="home-meta" aria-label="Focus areas">
          {HIGHLIGHTS.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <p className="lede home-lede">
          I build web apps, data pipelines, and machine learning tools that make everyday work a
          little easier.
        </p>

        <div className="home-actions">
          <Link to="/projects" className="btn btn-primary">
            <PlayIcon /> Browse projects
          </Link>
          <Link to="/contact" className="btn">
            Get in touch
          </Link>
        </div>
      </section>

      <section className="home-interests container">
        <h2 className="section-title">Interests</h2>
        <div className="interests-grid">
          {INTERESTS.map((item, index) => (
            <article key={item.title} className="card tile interest-card">
              <span className="interest-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
