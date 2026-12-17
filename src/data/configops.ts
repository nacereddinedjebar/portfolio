export interface ConfigOpsModule {
  id: string;
  node: string;
  title: string;
  badge?: string;
  summary: string;
  features: string[];
  problemSolved: string;
}

export interface ConfigOpsBenchmark {
  workflow: string;
  nativeSccm: string;
  powerShell: string;
  configOps: string;
  gain: string;
}

export interface ConfigOpsScreenshot {
  id: string;
  title: string;
  category: 'Device' | 'Security' | 'Remote Tools' | 'Collection' | 'User Analyzer' | 'Distribution & Apps';
  src: string;
  caption: string;
  highlights: string[];
}

export const CONFIGOPS_META = {
  name: 'ConfigOps Right Click Tools',
  version: '2.0.0',
  edition: 'Enterprise Edition (64-bit / AnyCPU)',
  runtime: '.NET Framework 4.8 (C# / WinForms)',
  persistence: 'Native Windows SQLite (winsqlite3.dll via P/Invoke)',
  ipc: 'Windows Named Pipes & Win32 Named Mutexes',
  footprint: 'Zero Client Agent • <40 MB UI RAM • <25 MB Tray Daemon RAM',
  contactEmail: 'djebarnacereddine@gmail.com',
  licensingSubject: 'ConfigOps Right Click Tools v2.0 - Licensing & Demo Inquiry',
  osRequirements: 'Windows 10 (1809+) / Windows 11 / Windows Server 2016–2025 with SCCM/MECM Admin Console',
};

export const CONFIGOPS_MODULES: ConfigOpsModule[] = [
  {
    id: 'device-remove-collections',
    node: 'Device Node',
    title: '1-Click Remove Device from All Collections',
    badge: 'New Feature',
    summary:
      'Instantly enumerates every SCCM collection a device belongs to, lets administrators filter or select all direct memberships with one click (optionally hiding dynamic query collections), and removes the device cleanly with auto-refresh.',
    features: [
      'Lists all collections containing the selected device with Collection ID, Membership Type & Status',
      '1-Click Select All / Select None & Search Collections filter',
      'Toggle to Hide Dynamic Query Membership so only safe Direct rules are targeted',
      'Optional auto-refresh of all affected collections immediately after removal',
    ],
    problemSolved:
      'Eliminates hunting across dozens of collections manually when decommissioning, re-staging, or un-targeting an endpoint.',
  },
  {
    id: 'device-diagnostics',
    node: 'Device Node',
    title: 'Real-Time Diagnostics & Hybrid Inventory',
    summary:
      'Instant right-click access on any SCCM device for ICMP + Reverse DNS verification, live WMI hardware telemetry, logical disk threshold alerts, and hybrid Live Registry / SCCM software inventory.',
    features: [
      'Ping Device with Live IP vs SCCM IP & Reverse PTR match',
      'Hardware & System Info (Manufacturer, Model, Serial, CPU, RAM, OS Build, Last Logon)',
      'Logical Disk Space Diagnostics with <10–15% exhaustion alerts',
      'Hybrid Software Inventory (Live 32/64-bit Registry + SCCM DB fallback + Fleet Search)',
    ],
    problemSolved:
      'Eliminates nested Resource Explorer clicks and 3–7 day stale hardware inventory delays.',
  },
  {
    id: 'device-security',
    node: 'Device Node',
    title: 'Security Vault: LAPS & BitLocker',
    badge: 'New in v2.0',
    summary:
      'One-click retrieval of Active Directory LAPS local administrator passwords and BitLocker volume recovery keys directly inside the operator context with automatic clipboard copy.',
    features: [
      'Get LAPS Password from AD under operator RBAC permissions',
      'Get BitLocker Recovery Key for rapid endpoint unlock',
      'Auto-copies retrieved secret to clipboard with visual confirmation',
      'Zero stored credentials — strictly uses Integrated Windows Authentication (Kerberos)',
    ],
    problemSolved:
      'Removes manual Active Directory Users & Computers attribute lookups during urgent helpdesk lockouts.',
  },
  {
    id: 'device-remote-tools',
    node: 'Device Node',
    title: 'Remote Tools & One-Click CCM Logs',
    badge: 'Expanded in v2.0',
    summary:
      'Launches authenticated administrative shells, Explorer++ C$ browsing, MMC snap-ins, Remote Registry Assistant, and 11 mission-critical SCCM client logs in CMTrace.',
    features: [
      'Browse Folders via Explorer++ directly to \\\\host\\c$',
      'Remote CMD & Remote PowerShell via digitally signed Sysinternals PsExec / WinRM',
      'Remote Services, Remote Event Viewer & Computer Management MMCs',
      'Remote Registry Assistant with automatic hostname clipboard copy',
      '11 Direct CCM Logs (AppEnforce, ExecMgr, CAS, UpdatesDeployment, Scripts.log, etc.) in CMTrace',
    ],
    problemSolved:
      'Replaces manual UNC path traversal (\\\\host\\c$\\windows\\ccm\\logs) and hostname typing into mmc.exe.',
  },
  {
    id: 'device-automation',
    node: 'Device Node',
    title: 'Client Automation, Session & Power Control',
    summary:
      'Triggers remote gpupdate /force, all 10 standard WMI SMS_Client action schedules, Last Logged-On User details, workstation Lock/Logoff, and 30-second guarded Restart/Shutdown.',
    features: [
      'Run GPUpdate (/force) asynchronously with real-time exit code feedback',
      'Trigger all 10 SCCM Client Actions simultaneously (10/10 verification)',
      'Last Logged-On User Details (AD + SCCM UDA correlation)',
      'Remote Lock Device, Logoff User, Restart & Shutdown with safety banner',
    ],
    problemSolved:
      'Avoids remoting into endpoints or clicking through Control Panel Configuration Manager applets.',
  },
  {
    id: 'collection-fleet',
    node: 'Device Collection Node',
    title: 'Multi-Threaded Collection Fleet Engine',
    summary:
      'Transforms collection right-clicks into a bounded 10-thread parallel operations hub for bulk membership provisioning, fleet ping/DNS audits, hardware/software exports, and mass policy pushes.',
    features: [
      'Bulk Add & Remove Devices by pasting lists from Excel/CSV (atomic SMS_CollectionRuleDirect)',
      'Collection-Wide Ping & Reverse DNS verification (MATCH / MISMATCH / NO PTR)',
      'Collection-Wide Parallel Hardware Inventory & Last Logged-On User Details with CSV export',
      'Enterprise Software Inventory Analyzer (multi-facet filter across 2,800+ devices)',
      'Multi-Threaded GPUpdate & 10-Action Client Cycle Runner',
    ],
    problemSolved:
      'Replaces one-by-one Direct Membership wizards and PowerShell loops that hang or exhaust memory at 500–1,000+ nodes.',
  },
  {
    id: 'user-analyzer',
    node: 'User & User Collection Node',
    title: 'AD & SCCM User Information Analyzer',
    summary:
      'Correlates Active Directory LDAP attributes with SCCM discovery and User Device Affinity (UDA) data for single users or entire user collections.',
    features: [
      'Displays Username, Domain, Full Name, Department, Division, Email, Line Manager & Creation Date',
      'Summary telemetry cards (Total Users, Departments, Domains)',
      'Instant Search, Department & Domain dropdown filters',
      'One-click Export to CSV for departmental and license audits',
    ],
    problemSolved:
      'Unifies ADUC and SCCM user identity + primary workstation telemetry in a single view.',
  },
  {
    id: 'content-scheduler',
    node: 'Applications & Packages Node',
    title: 'Off-Peak Content Scheduler & Deployment Stats',
    badge: 'v2.0 Stats Added',
    summary:
      'Schedules Applications, Packages, OS Images, Boot Images, Driver Packs, and Updates to DP Groups or Standalone DPs via a SQLite-backed tray daemon, plus interactive Deployment Statistics.',
    features: [
      'Quick off-peak presets (+1 Hour, Tonight 22:00, Tomorrow 02:00) + Immediate dispatch',
      'Expandable hierarchical Queue / Pending Jobs, Distribution History & Activity Logs',
      'Always-Active System Tray Daemon (<25 MB RAM) persists across console close & reboots',
      'Deployment Statistics (v2.0): Collection success/error/unknown breakdown + device drill-down & CSV export',
    ],
    problemSolved:
      'Solves native SCCM’s lack of scheduled content distribution, preventing daytime branch WAN saturation.',
  },
];

export const CONFIGOPS_BENCHMARKS: ConfigOpsBenchmark[] = [
  {
    workflow: 'Ping & Reverse DNS Audit (100 Endpoints)',
    nativeSccm: 'Not supported (>15 min manual)',
    powerShell: '124.5s serial / 8.4s parallel (42% CPU)',
    configOps: '3.2s total (4.8% peak CPU)',
    gain: '280x faster vs manual',
  },
  {
    workflow: 'Hardware Telemetry Extraction (50 Endpoints)',
    nativeSccm: '~12.5 min (Resource Explorer)',
    powerShell: '48.7s (30s DCOM hangs on offline)',
    configOps: '6.8s parallel + CSV export',
    gain: '110x faster vs console',
  },
  {
    workflow: 'Live Software Inventory Discovery',
    nativeSccm: '3–7 days stale HW inventory',
    powerShell: '4.2s (requires WinRM)',
    configOps: '420ms via Live Remote Registry',
    gain: 'Real-time accuracy',
  },
  {
    workflow: 'Trigger All 10 SCCM Cycles (1,000 Endpoints)',
    nativeSccm: '1 cycle only, no per-node audit',
    powerShell: 'Failed (host memory exhaustion)',
    configOps: '138s total (100% telemetry)',
    gain: 'Zero failures at 1k scale',
  },
  {
    workflow: 'Off-Peak 15 GB OS Image to 12 Branch DPs',
    nativeSccm: 'Daytime WAN saturation (45 min)',
    powerShell: 'Fragile Task Scheduler scripts',
    configOps: '30s setup • 2:00 AM auto-dispatch',
    gain: '0% daytime WAN impact',
  },
];

export const CONFIGOPS_SECURITY_PILLARS = [
  {
    title: 'Zero External Dependencies',
    detail: 'Pure .NET 4.8 + Windows native winsqlite3.dll; no third-party NuGet/DLL supply-chain or hijacking risks.',
  },
  {
    title: 'Zero Stored Credentials',
    detail: 'No saved passwords, tokens, or service accounts. Uses live Integrated Windows Authentication (Kerberos SSPI).',
  },
  {
    title: 'PacketPrivacy Wire Encryption',
    detail: 'All WMI/DCOM calls enforce ImpersonationLevel.Impersonate + AuthenticationLevel.PacketPrivacy over RPC.',
  },
  {
    title: 'Native SCCM RBAC & Audit Trail',
    detail: 'SMS Provider enforces operator Security Roles/Scopes and logs SMS_StatusMessage audit records.',
  },
  {
    title: 'STRIDE & Compliance Aligned',
    detail: 'Medium-integrity process, Local\\ named pipe isolation, bounded concurrency; aligns with NIST SP 800-53, CIS & ISO 27001.',
  },
];

export const CONFIGOPS_SCREENSHOTS: ConfigOpsScreenshot[] = [
  {
    id: 'remove-from-colls-menu',
    title: 'Remove Device from Collections Menu',
    category: 'Device',
    src: './screenshots/device-remove-collections-menu.png',
    caption: 'Top-level ConfigOps right-click action on any device to inspect and strip its collection memberships in one place.',
    highlights: ['1-Click device cleanup', 'Direct context menu', 'Decommissioning helper'],
  },
  {
    id: 'remove-from-colls-ui',
    title: 'Remove Device from All Collections (1-Click)',
    category: 'Device',
    src: './screenshots/device-remove-collections.png',
    caption: 'Displays all 73+ collections a device belongs to with Search, Hide Dynamic Query Membership, Select All, and automatic collection refresh.',
    highlights: ['Select All / Search filter', 'Hides Dynamic Query rules', 'Auto-refresh collections'],
  },
  {
    id: 'diag-menu',
    title: 'Device Diagnostics Context Menu',
    category: 'Device',
    src: './screenshots/device-diagnostics-menu.png',
    caption: 'Native SCCM right-click integration exposing Diagnostics, Security, Remote Tools, Automation, User/Power Actions, and CCM Logs.',
    highlights: ['15 XML Extension GUIDs', 'Zero console lag', '7 modular submenus'],
  },
  {
    id: 'ping-single',
    title: 'Single Device Ping & DNS Match',
    category: 'Device',
    src: './screenshots/device-ping.png',
    caption: 'Cross-references registered SCCM IP against live ICMP response and reverse DNS PTR lookup to catch stale records.',
    highlights: ['ICMP 3000ms timeout', 'Reverse PTR validation', 'CSV export'],
  },
  {
    id: 'device-details',
    title: 'Live Hardware & System Telemetry',
    category: 'Device',
    src: './screenshots/device-details.png',
    caption: 'Queries live WMI (with SCCM fallback) for chassis model, serial number, CPU, RAM, OS build, last user, and client version.',
    highlights: ['Live WMI query', 'OS Build & Last Logon', 'Instant refresh'],
  },
  {
    id: 'disk-space',
    title: 'Logical Disk Space Diagnostics',
    category: 'Device',
    src: './screenshots/device-disk-space.png',
    caption: 'Inspects Win32_LogicalDisk volumes in real time with total capacity, free GB, and used percentage alerts.',
    highlights: ['Pre-patch capacity check', 'Color-coded <15% alerts', 'Zero WinRM needed'],
  },
  {
    id: 'installed-sw',
    title: 'Hybrid Software Inventory Viewer',
    category: 'Device',
    src: './screenshots/device-installed-software.png',
    caption: 'Switch seamlessly between Auto, Live Remote Registry (420ms), or SCCM DB inventory with instant search filtering.',
    highlights: ['32/64-bit Uninstall hives', 'Auto fallback mode', 'Version & Publisher'],
  },
  {
    id: 'security-menu',
    title: 'Security Actions Menu (v2.0)',
    category: 'Security',
    src: './screenshots/device-security-menu.png',
    caption: 'Dedicated Security submenu introduced in v2.0.0 for instant AD LAPS password and BitLocker recovery key retrieval.',
    highlights: ['New in v2.0.0', 'AD RBAC enforced', 'No credential caching'],
  },
  {
    id: 'laps-modal',
    title: 'One-Click LAPS Password Retrieval',
    category: 'Security',
    src: './screenshots/device-laps.png',
    caption: 'Fetches the target workstation’s LAPS password via authenticated LDAP and automatically copies it to the clipboard.',
    highlights: ['Auto-clipboard copy', 'Kerberos authenticated', 'Sub-second lookup'],
  },
  {
    id: 'bitlocker-modal',
    title: 'BitLocker Recovery Key Lookup',
    category: 'Security',
    src: './screenshots/device-bitlocker.png',
    caption: 'Retrieves the 48-digit BitLocker recovery password from Active Directory for rapid pre-boot drive recovery.',
    highlights: ['48-digit recovery key', 'Auto-clipboard copy', 'Zero ADUC clicks'],
  },
  {
    id: 'remote-tools-menu',
    title: 'Remote Tools Submenu (v2.0)',
    category: 'Remote Tools',
    src: './screenshots/device-remote-tools-menu.png',
    caption: 'Launches Explorer++ C$ browse, PsExec CMD/PowerShell, Services, Event Viewer, Computer Management, and Remote Registry.',
    highlights: ['7 remote utilities', 'Signed Sysinternals PsExec', 'Direct MMC targeting'],
  },
  {
    id: 'remote-browse',
    title: 'Remote File System Browse (Explorer++)',
    category: 'Remote Tools',
    src: './screenshots/device-remote-browse.png',
    caption: 'Opens the endpoint’s administrative C$ share directly in dual-pane Explorer++ without manual UNC path entry.',
    highlights: ['Direct \\\\host\\c$', 'Dual-pane file ops', 'Inherited admin token'],
  },
  {
    id: 'remote-services',
    title: 'Remote Services MMC Snap-In',
    category: 'Remote Tools',
    src: './screenshots/device-remote-services.png',
    caption: 'Directly attaches services.msc to the target machine for immediate service inspection and restart.',
    highlights: ['Zero hostname typing', 'Native MMC security', 'One-click launch'],
  },
  {
    id: 'automation-menu',
    title: 'Automation & 10 SCCM Client Cycles',
    category: 'Device',
    src: './screenshots/device-automation-menu.png',
    caption: 'Run remote gpupdate /force or dispatch individual or all 10 standard Configuration Manager client evaluation cycles.',
    highlights: ['All 10 WMI cycles', 'Async GPUpdate', 'Zero Control Panel clicks'],
  },
  {
    id: 'sccm-actions-result',
    title: '10/10 Client Action Execution Tracker',
    category: 'Device',
    src: './screenshots/device-sccm-actions.png',
    caption: 'Real-time progress grid confirming 10/10 WMI TriggerSchedule execution with processed, success, and failure counts.',
    highlights: ['10/10 cycle verification', 'Live status grid', 'Stop/Cancel safety'],
  },
  {
    id: 'ccm-logs',
    title: 'One-Click CMTrace Log Inspection',
    category: 'Remote Tools',
    src: './screenshots/device-ccm-logs.png',
    caption: 'Opens AppEnforce.log and 10 other core CCM client logs directly in CMTrace with real-time tailing.',
    highlights: ['11 core CCM logs', 'Bundled CMTrace.exe', 'Live log tailing'],
  },
  {
    id: 'coll-menu',
    title: 'Device Collection Fleet Menu',
    category: 'Collection',
    src: './screenshots/collection-menu.png',
    caption: 'Collection-level actions for bulk membership management, parallel ping, user/hardware sweeps, and software inventory.',
    highlights: ['Multi-threaded fleet mode', '10 concurrent workers', 'Bulk provisioning'],
  },
  {
    id: 'coll-add',
    title: 'Bulk Add Devices to Collection',
    category: 'Collection',
    src: './screenshots/collection-add-devices.png',
    caption: 'Paste device lists from Excel/CSV to resolve ResourceIDs and create direct membership rules in one atomic batch.',
    highlights: ['Atomic SMS_CollectionRuleDirect', 'Auto membership refresh', 'Audit summary counts'],
  },
  {
    id: 'coll-ping',
    title: 'Collection-Wide Ping & DNS Grid',
    category: 'Collection',
    src: './screenshots/collection-ping.png',
    caption: 'Concurrent ICMP sweep across an entire collection highlighting Online/Offline status and DNS MATCH/MISMATCH anomalies.',
    highlights: ['3.2s per 100 nodes', 'Color-coded DNS flags', 'Exportable to CSV'],
  },
  {
    id: 'coll-hw',
    title: 'Collection Parallel Hardware Inventory',
    category: 'Collection',
    src: './screenshots/collection-devices-details.png',
    caption: 'Aggregates live CPU, RAM, Model, Serial Number, OS Build, and Last User across all online and offline collection devices.',
    highlights: ['Graceful offline handling', 'OS build compliance', '1-click CSV export'],
  },
  {
    id: 'coll-sw',
    title: 'Enterprise Software Inventory Analyzer',
    category: 'Collection',
    src: './screenshots/collection-software-inventory.png',
    caption: 'Fleet-wide software audit displaying summary cards, multi-facet Publisher/Architecture filters, and instant search.',
    highlights: ['Summary metric cards', '32/64-bit & Publisher filters', 'Compliance CSV export'],
  },
  {
    id: 'user-analyzer',
    title: 'AD & SCCM User Information Analyzer',
    category: 'User Analyzer',
    src: './screenshots/user-analyzer-collection.png',
    caption: 'Synthesizes Active Directory LDAP attributes and SCCM user records with Department/Domain filters and CSV export.',
    highlights: ['AD + SCCM correlation', 'Department & Domain filters', 'Manager & Email telemetry'],
  },
  {
    id: 'app-menu',
    title: 'Applications & Content Context Menu',
    category: 'Distribution & Apps',
    src: './screenshots/app-menu.png',
    caption: 'Integrates Schedule Content Distribution and v2.0 Deployment Statistics directly into SCCM Applications & Packages.',
    highlights: ['Apps, Packages & Images', 'Off-peak scheduling', 'Live stats drill-down'],
  },
  {
    id: 'schedule-dist',
    title: 'Off-Peak Content Distribution Scheduler',
    category: 'Distribution & Apps',
    src: './screenshots/app-schedule-distribution.png',
    caption: 'Target DP Groups or Standalone DPs with +1 Hour, Tonight 22:00, or Tomorrow 02:00 presets persisted in native SQLite.',
    highlights: ['SQLite persistent queue', 'System Tray daemon', 'DP Group & DP targeting'],
  },
  {
    id: 'deploy-stats',
    title: 'Deployment Statistics & Device Drill-Down (v2.0)',
    category: 'Distribution & Apps',
    src: './screenshots/app-deployment-stats.png',
    caption: 'Visualizes collection deployment success percentages and drills down into per-device Success, In Progress, Error, and Unknown states.',
    highlights: ['New in v2.0.0', 'Collection & Device drill-down', 'Status filter & CSV export'],
  },
];
