export type ProjectCategory = 'All' | 'SCCM & Tooling' | 'Intune & Cloud' | 'Automation & AD' | 'Security & Infra';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: 'Production' | 'Enterprise Rollout' | 'Ongoing Ops';
  year: string;
  summary: string;
  impact: string;
  architecture: string[];
  tags: string[];
  featured?: boolean;
  linkToTool?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'configops-v2',
    title: 'ConfigOps Right Click Tools v2.0.0',
    category: 'SCCM & Tooling',
    status: 'Production',
    year: '2026',
    featured: true,
    linkToTool: true,
    summary:
      'Enterprise-grade zero-dependency C# / .NET 4.8 SCCM console extension spanning 15 XML extension GUIDs across Devices, Collections, Users, and Applications.',
    impact:
      'Cuts 100-node ping/DNS diagnostics from >15 minutes to 3.2s and triggers all 10 SCCM cycles across 1,000 endpoints in 138s with zero console freezes.',
    architecture: [
      'C# .NET 4.8 WinForms with DoubleBuffered GDI+ (<40 MB RAM)',
      'Direct WMI / SMS Provider (PacketPrivacy encrypted RPC) & LDAP',
      'Native winsqlite3.dll persistence + <25 MB System Tray Scheduler Daemon',
      'v2.0 Additions: LAPS & BitLocker Vault, Explorer++ C$ Browse, Remote Services, Deployment Statistics',
    ],
    tags: ['C#', '.NET 4.8', 'SCCM', 'WMI', 'SQLite', 'Kerberos'],
  },
  {
    id: 'offpeak-content-scheduler',
    title: 'Off-Peak SCCM Content Distribution Scheduler',
    category: 'SCCM & Tooling',
    status: 'Production',
    year: '2026',
    summary:
      'Solved native SCCM’s absence of scheduled content distribution by building a SQLite-backed job queue and autonomous Windows tray daemon.',
    impact:
      'Enabled 15 GB+ Windows 11 OS images and driver packs to stage across branch Distribution Points at 02:00 AM with 0% daytime WAN impact.',
    architecture: [
      'Supports Applications, Packages, OS Images, Boot Images, Drivers & Software Updates',
      'Named Pipe IPC (Local\\ namespace) between Console UI and Tray Daemon',
      'Expandable hierarchical tree grid for Pending, Completed & Cancelled dispatches',
    ],
    tags: ['SCCM', 'SQLite', 'Named Pipes', 'WAN Optimization', 'Tray Daemon'],
  },
  {
    id: 'hybrid-software-analyzer',
    title: 'Enterprise Software Inventory Analyzer',
    category: 'SCCM & Tooling',
    status: 'Production',
    year: '2026',
    summary:
      'Dual-mode software discovery engine combining 420ms live remote registry inspection with fleet-wide SCCM database analytics across 2,800+ devices.',
    impact:
      'Eliminated 3–7 day hardware inventory lag for urgent vulnerability audits and license reconciliation.',
    architecture: [
      'RemoteRegistry API reading 32-bit & 64-bit Uninstall hives over RPC',
      'Auto fallback to SMS_G_System_ADD_REMOVE_PROGRAMS when endpoints are offline',
      'Multi-facet filtering (Publisher, Architecture, Keyword) & instant CSV export',
    ],
    tags: ['Remote Registry', 'SCCM WQL', 'Compliance', 'Inventory'],
  },
  {
    id: 'intune-cross-platform-uem',
    title: 'Multi-Platform Microsoft Intune UEM Administration',
    category: 'Intune & Cloud',
    status: 'Enterprise Rollout',
    year: '2024–2026',
    summary:
      'Unified device configuration, security compliance policies, and app lifecycle management across Windows, macOS, Android, and iOS fleets.',
    impact:
      'Standardized cross-OS compliance posture and coordinated automated InfoSec quarantine for non-compliant endpoints.',
    architecture: [
      'Platform-specific compliance & conditional access baselines',
      'Enterprise app packaging & monthly patch rings',
      'Coordinated security posture reporting with Information Security',
    ],
    tags: ['Microsoft Intune', 'macOS', 'iOS', 'Android', 'Compliance'],
  },
  {
    id: 'citrix-pxe-osd',
    title: 'Citrix Golden OS Image & PXE Boot OSD Pipeline',
    category: 'Security & Infra',
    status: 'Ongoing Ops',
    year: '2024–2026',
    summary:
      'Maintained hardened Windows OS images in SCCM for PXE boot reimaging alongside Citrix virtual desktop golden images.',
    impact:
      'Delivered consistent, patched, and pre-hardened virtual and physical workspace builds across banking operations.',
    architecture: [
      'Periodic WIM servicing with monthly Windows & 3rd-party updates',
      'Driver package maintenance & PXE boot image distribution',
      'Citrix VDI golden image optimization and snapshot governance',
    ],
    tags: ['Citrix VDI', 'PXE OSD', 'Windows 11', 'Golden Image', 'Patching'],
  },
  {
    id: 'ad-sccm-lifecycle-hygiene',
    title: 'AD & SCCM Lifecycle Hygiene & Defender Hardening',
    category: 'Automation & AD',
    status: 'Ongoing Ops',
    year: '2023–2026',
    summary:
      'Automated monthly stale device/user cleanup in Active Directory & SCCM, combined with M365 Defender anti-phishing and FortiMail Cloud hardening.',
    impact:
      'Improved patch compliance accuracy by purging ghost records and strengthened email/endpoint threat defense.',
    architecture: [
      'PowerShell automation for AD & SCCM inactive device/user remediation',
      'M365 Defender inbound/outbound anti-spam & anti-phishing policies',
      'FortiMail Cloud domain controls, Exchange quotas & RBAC access reviews',
    ],
    tags: ['PowerShell', 'Active Directory', 'M365 Defender', 'FortiMail', 'Hygiene'],
  },
];
