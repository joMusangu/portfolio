import githubLogo from '../assets/github-logo.png';
import gmailLogo from '../assets/gmail-logo.jpg';
import instagramLogo from '../assets/instagram-logo.webp';
import linkedinLogo from '../assets/linkedin-logo.png';
import './ContactPage.css';

const socialLinks = [
  { name: 'Email', handle: 'mjtshisau@gmail.com', url: 'mailto:mjtshisau@gmail.com', logo: gmailLogo, logoClass: 'gmail' },
  { name: 'LinkedIn', handle: 'tshisau-musangu', url: 'https://www.linkedin.com/in/tshisau-musangu/', logo: linkedinLogo, logoClass: 'linkedin' },
  { name: 'GitHub', handle: 'joMusangu', url: 'https://github.com/joMusangu', logo: githubLogo, logoClass: 'github' },
  { name: 'Instagram', handle: 'joseph._.musangu', url: 'https://www.instagram.com/joseph._.musangu/', logo: instagramLogo, logoClass: 'instagram' }
];

const ContactPage = () => (
  <div className="contact-page">
    <header className="page-header container">
      <p className="eyebrow">Channel 03</p>
      <h1 className="page-title">Contact</h1>
      <p className="lede">
        Have a project, role, or idea in mind? I'm always excited to work on something new.
        Let's connect and build something great together.
      </p>
    </header>

    <section className="container">
      <ul className="social-grid">
        {socialLinks.map(social => (
          <li key={social.name}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label={`${social.name}: ${social.handle}`}
              title={social.handle}
            >
              <span className={`tile social-logo ${social.logoClass}`}>
                <img src={social.logo} alt="" />
              </span>
              <span className="social-name">{social.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  </div>
);

export default ContactPage;
