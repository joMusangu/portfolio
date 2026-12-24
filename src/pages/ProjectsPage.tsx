import { useState, type CSSProperties } from 'react';
import './ProjectsPage.css';

type Category = 'web' | 'tools';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  tone: string;
  liveUrl?: string;
  githubUrl?: string;
  category: Category;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Blueprint',
    description: 'A comprehensive academic portfolio management system that helps students organize coursework, track grades, create flashcards, and manage academic materials.',
    technologies: ['TypeScript', 'CSS', 'Django', 'PostgreSQL'],
    tone: '#6366f1',
    githubUrl: 'https://github.com/joMusangu/blueprint-system',
    category: 'web'
  },
  {
    id: 2,
    title: 'Movie Reservation App',
    description: 'A movie reservation application with a 5-star rating system. Features frontend built with Next.js and backend built with Django.',
    technologies: ['Next.js', 'Django', 'Python', 'React'],
    tone: '#f43f5e',
    githubUrl: 'https://github.com/joMusangu/movie-ui',
    category: 'web'
  },
  {
    id: 3,
    title: 'Vehicle Rental System',
    description: 'A full-stack rental app with trip planning and fuel-stop recommendations, Stripe payments, and persistent data storage. Reduced booking time by 30%.',
    technologies: ['Java', 'React', 'Google Maps API', 'Stripe', 'SQL/NoSQL'],
    tone: '#22c55e',
    category: 'web'
  },
  {
    id: 4,
    title: 'Warehouse Barcode Scanner',
    description: 'A Python tool for multi-barcode scanning, exporting structured CSVs and improving warehouse inventory accuracy by 20%, saving 5+ hours/week in manual entry.',
    technologies: ['Python', 'CSV Export', 'Barcode Scanning'],
    tone: '#f59e0b',
    category: 'tools'
  },
  {
    id: 5,
    title: 'Chick-fil-A Trivia Game',
    description: 'An interactive trivia game designed to help users learn and understand the history of Chick-fil-A in a fun, engaging way. Features multiple choice questions, scoring system, and educational content.',
    technologies: ['Python', 'AWS', 'React'],
    tone: '#e51636',
    category: 'web'
  },
  {
    id: 6,
    title: 'Premier League Title Predictor',
    description: 'Predicts season-end champions by simulating every remaining fixture using team strength (xG/Elo), injuries, and schedule difficulty. Outputs calibrated title odds and weekly updates.',
    technologies: ['Python', 'scikit-learn', 'statsmodels', 'XGBoost/LightGBM', 'MLflow', 'Postgres/Parquet'],
    tone: '#a855f7',
    category: 'tools'
  }
];

const categories: { key: 'all' | Category; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'web', label: 'Web apps' },
  { key: 'tools', label: 'Tools & utilities' }
];

const ProjectsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | Category>('all');

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="projects-page">
      <header className="page-header container">
        <p className="eyebrow">Channel 02</p>
        <h1 className="page-title">Projects</h1>
        <p className="lede">
          A collection of full-stack applications, web tools, and machine learning work.
          Each project showcases modern development practices and real-world impact.
        </p>
      </header>

      <section className="container">
        <div className="category-filter" role="group" aria-label="Filter projects">
          {categories.map(category => (
            <button
              key={category.key}
              type="button"
              className={`filter-button${selectedCategory === category.key ? ' active' : ''}`}
              aria-pressed={selectedCategory === category.key}
              onClick={() => setSelectedCategory(category.key)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map(project => (
            <article
              key={project.id}
              className="card tile project-card"
              style={{ '--art': project.tone } as CSSProperties}
            >
              <div className="project-art">
                <span className="project-art-label">
                  {project.category === 'web' ? 'Web app' : 'Tool'}
                </span>
                <h3 className="project-art-title">{project.title}</h3>
              </div>

              <div className="project-content">
                <p className="project-description">{project.description}</p>

                <ul className="project-technologies">
                  {project.technologies.map(tech => (
                    <li key={tech} className="tech-tag">{tech}</li>
                  ))}
                </ul>

                {(project.liveUrl || project.githubUrl) && (
                  <div className="project-links">
                    {project.liveUrl && (
                      <a href={project.liveUrl} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                        Live demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a href={project.githubUrl} className="btn" target="_blank" rel="noopener noreferrer">
                        GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

    </div>
  );
};

export default ProjectsPage;
