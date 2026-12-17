export type CertCategory = 'Microsoft Expert' | 'Microsoft Associate' | 'Security & Network' | 'Fundamentals & ITSM';

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  category: CertCategory;
  code: string;
  level: 'Expert' | 'Associate' | 'Core' | 'Foundational';
  focus: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'az-305',
    name: 'Microsoft Certified: Azure Solutions Architect Expert',
    issuer: 'Microsoft',
    category: 'Microsoft Expert',
    code: 'AZ-305',
    level: 'Expert',
    focus: 'Enterprise cloud architecture, identity, governance, hybrid networking & resilient compute.',
  },
  {
    id: 'az-400',
    name: 'Microsoft Certified: DevOps Engineer Expert',
    issuer: 'Microsoft',
    category: 'Microsoft Expert',
    code: 'AZ-400',
    level: 'Expert',
    focus: 'CI/CD pipelines, Infrastructure as Code, release automation & observability.',
  },
  {
    id: 'ms-102',
    name: 'Microsoft 365 Certified: Administrator Expert',
    issuer: 'Microsoft',
    category: 'Microsoft Expert',
    code: 'MS-102',
    level: 'Expert',
    focus: 'M365 tenant architecture, Entra ID, Defender XDR, compliance & enterprise identity.',
  },
  {
    id: 'md-102',
    name: 'Microsoft 365 Certified: Endpoint Administrator Associate',
    issuer: 'Microsoft',
    category: 'Microsoft Associate',
    code: 'MD-102',
    level: 'Associate',
    focus: 'Microsoft Intune, SCCM co-management, Autopilot, Windows 11 deployment & endpoint security.',
  },
  {
    id: 'az-500',
    name: 'Microsoft Certified: Azure Security Engineer Associate',
    issuer: 'Microsoft',
    category: 'Microsoft Associate',
    code: 'AZ-500',
    level: 'Associate',
    focus: 'Zero-trust security controls, RBAC, Defender for Cloud, Key Vault & network hardening.',
  },
  {
    id: 'az-104',
    name: 'Microsoft Certified: Azure Administrator',
    issuer: 'Microsoft',
    category: 'Microsoft Associate',
    code: 'AZ-104',
    level: 'Associate',
    focus: 'Azure VMs, virtual networks, storage, Entra ID administration & monitoring.',
  },
  {
    id: 'nse-3',
    name: 'Fortinet NSE 3 Network Security Associate Level 3',
    issuer: 'Fortinet',
    category: 'Security & Network',
    code: 'NSE 3',
    level: 'Core',
    focus: 'Enterprise Fortinet security fabric solutions, FortiMail & perimeter defense.',
  },
  {
    id: 'nse-2',
    name: 'Fortinet NSE 2 Network Security Associate Level 2',
    issuer: 'Fortinet',
    category: 'Security & Network',
    code: 'NSE 2',
    level: 'Core',
    focus: 'Evolution of cybersecurity threats, firewalling & secure network architecture.',
  },
  {
    id: 'nse-1',
    name: 'Fortinet NSE 1 Network Security Associate Level 1',
    issuer: 'Fortinet',
    category: 'Security & Network',
    code: 'NSE 1',
    level: 'Foundational',
    focus: 'Threat landscape fundamentals and network security awareness.',
  },
  {
    id: 'fcf-threat',
    name: 'FCF – Introduction to the Threat Landscape 3.0',
    issuer: 'Fortinet',
    category: 'Security & Network',
    code: 'FCF 3.0',
    level: 'Foundational',
    focus: 'Modern attack vectors, ransomware defense & enterprise threat intelligence.',
  },
  {
    id: 'itil-v4',
    name: 'ITIL Foundation V4',
    issuer: 'AXELOS / PeopleCert',
    category: 'Fundamentals & ITSM',
    code: 'ITIL v4',
    level: 'Core',
    focus: 'IT service management, change enablement, incident & SLA governance.',
  },
  {
    id: 'comptia-a-plus',
    name: 'CompTIA A+',
    issuer: 'CompTIA',
    category: 'Fundamentals & ITSM',
    code: 'A+',
    level: 'Core',
    focus: 'Hardware diagnostics, OS troubleshooting, networking & endpoint support.',
  },
  {
    id: 'az-900',
    name: 'Microsoft Certified: Azure Fundamentals',
    issuer: 'Microsoft',
    category: 'Fundamentals & ITSM',
    code: 'AZ-900',
    level: 'Foundational',
    focus: 'Cloud architecture principles, Azure core services, SLA & governance.',
  },
  {
    id: 'ms-900',
    name: 'Microsoft 365 Certified: Fundamentals',
    issuer: 'Microsoft',
    category: 'Fundamentals & ITSM',
    code: 'MS-900',
    level: 'Foundational',
    focus: 'Modern workplace capabilities, M365 security, compliance & licensing.',
  },
];

export const TRAINING_COURSES: string[] = [
  'Microsoft Windows Server 2016 / 2019 Administration',
  'Microsoft Active Directory Domain Services',
  'Microsoft Azure Cloud Administration',
  'Microsoft 365 Office, Exchange, Defender & Intune',
  'Microsoft Exchange Server Setup & Deployment',
  'Microsoft 365 Defender Threat Protection',
  'Microsoft Intune Modern Endpoint Management',
  'CEH: Certified Ethical Hacking',
  'Linux OS Management & Administration',
  'CCNA: Cisco Routing & Switching',
  'Enterprise Physical Security Training',
];
