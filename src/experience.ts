import chickFilALogo from './assets/chick-fil-a-logo.png';
import pennymacLogo from './assets/pennymac-logo.png';
import texasTechLogo from './assets/texas-tech-logo.png';

export interface Role {
  title: string;
  period: string;
  highlights: string[];
}

export interface Company {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  /** How the logo image fills the square icon tile. */
  logoFit: 'fill' | 'contain' | 'zoom';
  location?: string;
  period: string;
  color: string;
  iconBackground: string;
  roles: Role[];
}

export const COMPANIES: Company[] = [
  {
    id: 'pennymac',
    name: 'PennyMac',
    shortName: 'PennyMac',
    logo: pennymacLogo,
    logoFit: 'fill',
    period: 'Jun 2026 – Present',
    color: '#34afe0',
    iconBackground: '#ffffff',
    roles: [
      {
        title: 'Rotational Software Engineer',
        period: 'Jun 2026 – Present',
        highlights: [],
      },
    ],
  },
  {
    id: 'texas-tech',
    name: 'Texas Tech Hospitality Services',
    shortName: 'Texas Tech',
    logo: texasTechLogo,
    logoFit: 'contain',
    location: 'Lubbock, TX',
    period: 'Mar 2025 – Present',
    color: '#e0262b',
    iconBackground: '#ffffff',
    roles: [
      {
        title: 'IT Student Assistant',
        period: 'Mar 2025 – Present',
        highlights: [
          'Installed and configured software applications and hardware devices across campus dining services, reducing setup time by 30%.',
          'Resolved 15+ IT support tickets weekly for 8 dining locations and the Wiggins Complex, maintaining a 95% customer satisfaction rate.',
        ],
      },
    ],
  },
  {
    id: 'chick-fil-a',
    name: 'Chick-fil-A, Inc.',
    shortName: 'Chick-fil-A',
    logo: chickFilALogo,
    logoFit: 'zoom',
    location: 'Atlanta, GA',
    period: 'Jan 2024 – Aug 2025',
    color: '#e51636',
    iconBackground: '#dd0033',
    roles: [
      {
        title: 'Data Engineer Co-op III',
        period: 'May 2025 – Aug 2025',
        highlights: [
          'Built an ETL pipeline to transfer query history from Databricks to a web portal, enabling self-service access to usage insights and reducing manual support requests by 20+ hours per month.',
          'Improved data pipeline uptime to 99.9% through proactive maintenance, critical fixes, and resolving 10+ on-call alerts via OpsGenie.',
          'Piloted internal AI adoption by testing Databricks Genie and deploying a chatbot, increasing AI tool usage by 15%.',
        ],
      },
      {
        title: 'Software Engineer Co-op II',
        period: 'Aug 2024 – Dec 2024',
        highlights: [
          'Developed a full-stack web application for 5,000+ corporate staff to calculate tax implications of multi-state business travel, reducing processing time and ensuring 99.9% compliance with state regulations.',
          'Optimized RESTful API endpoints to reduce average response time, with Jest and JMock/JUnit test suites maintaining 90%+ code coverage.',
        ],
      },
      {
        title: 'Software Engineer Co-op I',
        period: 'Jan 2024 – Apr 2024',
        highlights: [
          'Engineered a React-based internal website mapping technology department structures for 700+ employees, reducing time spent on internal inquiries by 30%.',
          'Designed an AWS invoice automation system using SES and Textract with 85% accuracy, routing invoices via regex and fuzzy matching and cutting manual processing by 55%.',
        ],
      },
    ],
  },
];
