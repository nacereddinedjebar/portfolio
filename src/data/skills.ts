export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'emerald' | 'violet' | 'amber';
  items: { name: string; level: string }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'endpoint-uem',
    title: 'Endpoint Management & UEM',
    subtitle: 'Enterprise lifecycle, OSD & modern workplace',
    accent: 'cyan',
    items: [
      { name: 'SCCM / MECM (ConfigMgr)', level: 'Expert' },
      { name: 'Microsoft Intune (Win/macOS/iOS/Android)', level: 'Expert' },
      { name: 'Windows 10/11 OSD & PXE Boot Imaging', level: 'Expert' },
      { name: 'Monthly Patch & 3rd-Party Update Rings', level: 'Expert' },
      { name: 'Citrix Golden OS Image Management', level: 'Advanced' },
      { name: 'Group Policy (GPO) & Compliance Baselines', level: 'Expert' },
    ],
  },
  {
    id: 'automation-dev',
    title: 'Automation & Tool Development',
    subtitle: 'Zero-dependency enterprise tooling & scripting',
    accent: 'emerald',
    items: [
      { name: 'PowerShell Scripting & Runspaces', level: 'Expert' },
      { name: 'C# / .NET Framework 4.8 (WinForms)', level: 'Advanced' },
      { name: 'WMI / CIM & SMS Provider (WQL)', level: 'Expert' },
      { name: 'Remote Registry & Named Pipe IPC', level: 'Advanced' },
      { name: 'Native SQLite (winsqlite3.dll)', level: 'Advanced' },
      { name: 'Inno Setup Silent Enterprise Packaging', level: 'Advanced' },
    ],
  },
  {
    id: 'identity-cloud',
    title: 'Identity, Cloud & Collaboration',
    subtitle: 'Directory services, messaging & hybrid cloud',
    accent: 'violet',
    items: [
      { name: 'Active Directory (AD DS, OUs, LDAP)', level: 'Expert' },
      { name: 'Microsoft Entra ID (Azure AD)', level: 'Expert' },
      { name: 'Microsoft Azure Infrastructure', level: 'Expert' },
      { name: 'Exchange Server & Office 365 Admin', level: 'Advanced' },
      { name: 'Windows Server 2016–2025, DNS & Print', level: 'Expert' },
      { name: 'Linux OS Administration', level: 'Intermediate' },
    ],
  },
  {
    id: 'security-network',
    title: 'Security, Compliance & Networking',
    subtitle: 'Hardening, zero-trust & enterprise defense',
    accent: 'amber',
    items: [
      { name: 'Microsoft 365 Defender & Quarantine', level: 'Advanced' },
      { name: 'LAPS & BitLocker Key Management', level: 'Expert' },
      { name: 'FortiMail Cloud & Fortinet Security', level: 'Advanced' },
      { name: 'Kerberos / IWA & WMI PacketPrivacy', level: 'Advanced' },
      { name: 'TCP/IP, Routing, Switching & VPN', level: 'Advanced' },
      { name: 'ITIL v4 & SLA Incident Governance', level: 'Certified' },
    ],
  },
];
