import { POWERSHELL_SCRIPTS } from '../data/scripts';

export interface ExperienceItem {
  id: string;
  role: string;
  sector: string;
  period: string;
  current?: boolean;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  period: string;
}

export const PROFILE = {
  name: 'Nacereddine Djebar',
  handle: 'ndjebar',
  role: 'Senior Workspace Engineer',
  headline: 'Engineering Resilient Enterprise Endpoints, SCCM Tooling & Zero-Touch Automation',
  summary:
    'Senior Workspace Engineer & Systems Architect with 12+ years of hands-on experience designing, hardening, and automating Microsoft enterprise infrastructure across banking, government, and cloud MSP environments. Creator of ConfigOps Right Click Tools and production PowerShell automation suites.',
  scope: 'Global Enterprise & Cloud Infrastructure',
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Proficient' },
  ],
  githubUsername: 'nacereddinedjebar',
  linkedinUrl: 'https://www.linkedin.com/in/nacereddinedjebar',
  heroStats: [
    { label: 'Enterprise Experience', value: '12+ Yrs', sub: 'Banking, Gov & MSP' },
    { label: 'IT Certifications', value: '14 Certs', sub: 'Microsoft Expert & Security' },
    { label: 'Flagship Tooling', value: 'ConfigOps v2.0', sub: 'Zero-Dependency SCCM Suite' },
    { label: 'Automation Vault', value: `${POWERSHELL_SCRIPTS.length} Scripts`, sub: 'Sanitized Production PS1' },
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'enterprise-banking',
    role: 'Senior Workspace Engineer',
    sector: 'Enterprise Banking Sector',
    period: 'Mar 2024 – Present',
    current: true,
    highlights: [
      'Architect and deploy enterprise applications across managed endpoints via System Center Configuration Manager (SCCM / MECM).',
      'Create, harden, and maintain Windows OS images and PXE boot reimaging task sequences.',
      'Administer cross-platform UEM/MDM across Windows, macOS, Android, and iOS through Microsoft Intune (compliance, configuration & security baselines).',
      'Orchestrate monthly Windows and third-party application patch cycles to keep the enterprise fleet compliant.',
      'Maintain and update Citrix golden OS images for consistent virtual desktop performance.',
      'Engineered ConfigOps Right Click Tools (v1.0–v2.0) and PowerShell automation suites for device diagnostics, AD cleanup, and off-peak content distribution.',
      'Execute monthly Active Directory & SCCM lifecycle hygiene and partner with Information Security to quarantine non-compliant devices.',
    ],
    tags: ['SCCM / MECM', 'Microsoft Intune', 'Citrix VDI', 'PowerShell', 'C# .NET', 'Active Directory'],
  },
  {
    id: 'cloud-msp',
    role: 'IT Technical Support Engineer',
    sector: 'Managed Cloud & Data Center Services',
    period: 'Sep 2023 – Jan 2024',
    highlights: [
      'Managed Active Directory user accounts, OUs, NTFS shared folder permissions, Windows Print Server, and DNS records.',
      'Configured Microsoft 365 Defender anti-spam/anti-phishing policies and managed email security gateway domain whitelists, blocks, and quarantine releases.',
      'Administered Office 365 licensing, Azure/Entra device resource access, and Microsoft Intune device enrollment (Windows, Android, iOS).',
      'Configured Exchange Server mail recipients, security/distribution groups, quotas, forwarding rules, and mail policies.',
      'Delivered Tier 2/3 remote and onsite infrastructure & endpoint support.',
    ],
    tags: ['Microsoft 365 Defender', 'Exchange Server', 'Email Security', 'Azure AD', 'Intune', 'DNS'],
  },
  {
    id: 'gov-infra',
    role: 'IT Technical Support Engineer',
    sector: 'Government Infrastructure Operations',
    period: 'Aug 2018 – May 2023',
    highlights: [
      'Installed, configured, and troubleshot enterprise servers, storage systems, routers, switches, and network infrastructure.',
      'Administered employee user accounts, access permissions, operating systems, and line-of-business software.',
      'Diagnosed complex hardware, OS, and network connectivity incidents to resolution within strict enterprise SLAs.',
    ],
    tags: ['Windows Server', 'Networking', 'Storage & Hardware', 'SLA Operations', 'Enterprise Support'],
  },
  {
    id: 'early-support',
    role: 'IT Technical Support Engineer',
    sector: 'Systems & Network Support',
    period: 'Sep 2013 – Mar 2018',
    highlights: [
      'Deployed and administered Linux & Windows operating systems, routers, switches, and local network infrastructure.',
      'Performed remote diagnostics, hardware repairs, incident logging, and procedural improvements.',
    ],
    tags: ['Linux & Windows OS', 'Routing & Switching', 'Hardware Repair', 'Remote Diagnostics'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Science (MSc)',
    field: 'Industrial Maintenance',
    institution: 'University of Sciences and Technologies – Souk Ahras',
    period: 'Sep 2014 – Jul 2016',
  },
  {
    degree: 'Bachelor of Science (BSc)',
    field: 'Industrial Engineering and Maintenance',
    institution: 'University of Sciences and Technologies – Souk Ahras',
    period: 'Sep 2011 – Jul 2013',
  },
];
