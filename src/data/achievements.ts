export interface AchievementItem {
  id: string;
  metric: string;
  title: string;
  category: string;
  description: string;
  impact: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'configops-suite',
    metric: 'v2.0.0',
    title: 'Architected ConfigOps Right Click Tools Suite',
    category: 'Systems Engineering',
    description:
      'Designed and shipped a zero-external-dependency C# / .NET 4.8 SCCM console extension integrating 15 XML extension GUID nodes across devices, collections, users, and applications.',
    impact: 'Eliminated multi-step console friction and third-party DLL supply-chain risks across banking admin jump boxes.',
  },
  {
    id: 'ping-speedup',
    metric: '3.2s vs >15m',
    title: '280x Faster Collection Network & DNS Audits',
    category: 'Performance Benchmark',
    description:
      'Replaced serial ICMP/DNS verification with a SemaphoreSlim-throttled async engine validating live IP vs SCCM IP and reverse PTR match across 100 endpoints in 3.2 seconds at 4.8% peak CPU.',
    impact: 'Detects stale DNS records and offline nodes before software or patch deployments fail.',
  },
  {
    id: 'client-cycles-1000',
    metric: '1,000 Nodes / 138s',
    title: 'High-Concurrency 10-Cycle SCCM Action Runner',
    category: 'Scale & Reliability',
    description:
      'Engineered a bounded 10-thread WMI action dispatcher executing all 10 standard SMS_Client schedules simultaneously across 1,000 endpoints with zero console freezes or PowerShell host memory exhaustion.',
    impact: '100% per-device execution telemetry vs fire-and-forget native client notifications.',
  },
  {
    id: 'offpeak-wan',
    metric: '0% WAN Impact',
    title: 'Off-Peak Content Distribution & Tray Daemon',
    category: 'Network Optimization',
    description:
      'Built an embedded native SQLite (winsqlite3.dll) scheduler and <25 MB background tray daemon supporting Applications, Packages, OS Images, Boot Images, and Driver packs.',
    impact: 'Eliminated daytime branch WAN saturation when staging 15 GB+ Windows 11 OS images.',
  },
  {
    id: 'live-registry',
    metric: '420ms Live Audit',
    title: 'Hybrid Live-Registry Software Inventory',
    category: 'Compliance & Visibility',
    description:
      'Bypassed 3–7 day stale SCCM Hardware Inventory delays by inspecting remote 32/64-bit Uninstall registry hives directly over encrypted RPC with automatic SCCM database fallback.',
    impact: 'Instant verification across 2,800+ devices and 3,350+ unique software titles with CSV audit export.',
  },
  {
    id: 'enterprise-hygiene',
    metric: '12+ Years',
    title: 'Zero-Trust Endpoint Hygiene & Compliance',
    category: 'Security Operations',
    description:
      'Automated monthly AD/SCCM stale object cleanup, LAPS & BitLocker recovery integration, Citrix golden image lifecycle, and InfoSec quarantine workflows across banking and ministry environments.',
    impact: 'Maintained strict NIST SP 800-53, CIS, and ISO 27001 aligned endpoint posture.',
  },
];
