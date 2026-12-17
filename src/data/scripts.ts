export type ScriptCategory =
  | 'SCCM / MECM'
  | 'Active Directory'
  | 'Security & LAPS'
  | 'Endpoint & Intune'
  | 'Networking & Print';

export interface PowerShellScript {
  id: string;
  fileName: string;
  title: string;
  category: ScriptCategory;
  targetPlatform: string;
  description: string;
  resolves: string;
  explanation: string[];
  prerequisites: string[];
  parameters: { name: string; type: string; description: string }[];
  tags: string[];
  code: string;
}

export const POWERSHELL_SCRIPTS: PowerShellScript[] = [
  // ============================================================================
  // 1. SCCM / MECM
  // ============================================================================
  {
    id: 'sccm-add-remove-collection',
    fileName: 'Update-CMCollectionMembersBulk.ps1',
    title: 'Bulk Add or Remove Devices in SCCM Collection',
    category: 'SCCM / MECM',
    targetPlatform: 'SCCM / MECM Admin Console (CMSite Provider)',
    description:
      'Connects to the SCCM Site Provider drive and adds or removes direct membership rules for a list of devices read from a text file.',
    resolves:
      'Eliminates tedious one-by-one Direct Membership Rule wizard clicks when onboarding or retiring dozens of devices in SCCM collections.',
    explanation: [
      'Step 1: Imports the ConfigurationManager.psd1 module from $env:SMS_ADMIN_UI_PATH and mounts the CMSite PSDrive.',
      'Step 2: Reads computer hostnames line-by-line from the input file.',
      'Step 3: Resolves each device name to its SCCM ResourceID via Get-CMDevice and calls Add-CMDeviceCollectionDirectMembershipRule (or Remove-CMDeviceCollectionDirectMembershipRule).',
    ],
    prerequisites: ['SCCM Admin Console installed', 'ConfigurationManager PowerShell module', 'Collection Modify RBAC permission'],
    parameters: [
      { name: '-SiteCode', type: 'string', description: '3-character SCCM Site Code (e.g. PS1).' },
      { name: '-ProviderMachineName', type: 'string', description: 'FQDN of the SMS Provider server.' },
      { name: '-CollectionName', type: 'string', description: 'Target Device Collection name.' },
      { name: '-Action', type: 'Add | Remove', description: 'Whether to add or remove direct membership rules.' },
    ],
    tags: ['SCCM', 'Collection', 'Bulk Membership', 'Direct Rule'],
    code: `param(
    [string]$SiteCode = "PS1",
    [string]$ProviderMachineName = "sccm-primary.corp.local",
    [string]$CollectionName = "Target Workstation Collection",
    [string]$DeviceListPath = "C:\\Temp\\List_computers.txt",
    [ValidateSet("Add", "Remove")]
    [string]$Action = "Add"
)

if (-not (Get-Module ConfigurationManager)) {
    Import-Module "$($env:SMS_ADMIN_UI_PATH)\\..\\ConfigurationManager.psd1"
}
if (-not (Get-PSDrive -Name $SiteCode -PSProvider CMSite -ErrorAction SilentlyContinue)) {
    New-PSDrive -Name $SiteCode -PSProvider CMSite -Root $ProviderMachineName | Out-Null
}
Set-Location "$($SiteCode):\\"

Get-Content -Path $DeviceListPath | ForEach-Object {
    $device = Get-CMDevice -Name $_.Trim() -Fast
    if (-not $device) { Write-Warning "Not found in SCCM: $_"; return }

    if ($Action -eq "Add") {
        Add-CMDeviceCollectionDirectMembershipRule -CollectionName $CollectionName -ResourceId $device.ResourceID
    } else {
        Remove-CMDeviceCollectionDirectMembershipRule -CollectionName $CollectionName -ResourceId $device.ResourceID -Force
    }
}`,
  },
  {
    id: 'sccm-repair-inactive-client',
    fileName: 'Repair-InactiveCMClient.ps1',
    title: 'Repair Inactive SCCM Client & Trigger Cycles',
    category: 'SCCM / MECM',
    targetPlatform: 'Windows 10 / 11 Endpoints (SYSTEM / Admin)',
    description:
      'Restarts core ConfigMgr client dependencies (CcmExec, BITS, wuauserv, Winmgmt) and triggers 11 standard WMI client evaluation cycles.',
    resolves:
      'Recovers stalled or inactive SCCM clients that stopped reporting inventory or receiving software deployments without requiring a full client reinstall.',
    explanation: [
      'Step 1: Iterates through CcmExec, BITS, wuauserv, and Winmgmt—restarting running services or starting stopped ones.',
      'Step 2: Waits 10 seconds for the SMS Agent Host WMI provider (root\\ccm) to initialize cleanly.',
      'Step 3: Invokes TriggerSchedule on root\\ccm:SMS_Client across 11 schedule GUIDs (Hardware/Software Inventory, Discovery, Policies, Updates) and prints a success summary.',
    ],
    prerequisites: ['Local Administrator or SYSTEM privileges', 'SCCM Client installed'],
    parameters: [],
    tags: ['SCCM', 'CcmExec', 'Remediation', 'WMI', 'Client Health'],
    code: `# Requires Administrator / SYSTEM Privileges
$Services = @("CcmExec", "BITS", "wuauserv", "Winmgmt")

foreach ($Service in $Services) {
    try {
        $Svc = Get-Service -Name $Service -ErrorAction Stop
        if ($Svc.Status -eq "Running") {
            Restart-Service $Service -Force -ErrorAction Stop
        } else {
            Start-Service $Service -ErrorAction Stop
        }
    } catch {}
}

Start-Sleep -Seconds 10

$SccmActions = @(
    '{00000000-0000-0000-0000-000000000001}', # Hardware Inventory
    '{00000000-0000-0000-0000-000000000002}', # Software Inventory
    '{00000000-0000-0000-0000-000000000003}', # Discovery Data Collection
    '{00000000-0000-0000-0000-000000000010}', # File Collection
    '{00000000-0000-0000-0000-000000000011}', # Software Metering
    '{00000000-0000-0000-0000-000000000021}', # Machine Policy Assignments Request
    '{00000000-0000-0000-0000-000000000022}', # Machine Policy Evaluation
    '{00000000-0000-0000-0000-000000000023}', # Refresh Default MP Task
    '{00000000-0000-0000-0000-000000000108}', # Software Updates Assignments Evaluation
    '{00000000-0000-0000-0000-000000000109}', # Software Updates Deployment Evaluation
    '{00000000-0000-0000-0000-000000000113}'  # Software Updates Scan Cycle
)

$SuccessCount = 0
foreach ($Guid in $SccmActions) {
    try {
        Invoke-CimMethod -Namespace "root\\ccm" -ClassName "SMS_Client" -MethodName "TriggerSchedule" -Arguments @{ sScheduleID = $Guid } -ErrorAction Stop | Out-Null
        $SuccessCount++
    } catch {}
}

Write-Host "Services checked/restarted. $SuccessCount/$($SccmActions.Count) actions triggered." -ForegroundColor Green`,
  },
  {
    id: 'sccm-client-health-check',
    fileName: 'Get-CMClientHealthCheck.ps1',
    title: 'Comprehensive SCCM Client Health Diagnostics',
    category: 'SCCM / MECM',
    targetPlatform: 'Windows 10 / 11 Endpoints',
    description:
      'Runs an end-to-end diagnostic inspection of the ConfigMgr client: OS build, service states, Client GUID, site code, MP candidates, SMS certificates, WMI namespaces, CCM cache, and tail of key logs.',
    resolves:
      'Accelerates L2/L3 client troubleshooting by gathering every critical SCCM health signal into one structured console readout.',
    explanation: [
      'Step 1: Captures OS version/build and queries root\\ccm:SMS_Client for installation status and client version.',
      'Step 2: Audits CcmExec, BITS, Winmgmt, and wuauserv status/StartMode alongside HKLM:\\SOFTWARE\\Microsoft\\CCM registration keys.',
      'Step 3: Checks SMS_Authority, SMS_ActiveMPCandidate, LocalMachine\\SMS certificates, and 4 core CCM WMI namespaces.',
      'Step 4: Reports CCMCache location/size and tails the last 10 lines of ClientIDManagerStartup, LocationServices, and CCMMessaging logs.',
    ],
    prerequisites: ['Local Administrator privileges', 'PowerShell 5.1+'],
    parameters: [],
    tags: ['SCCM', 'Diagnostics', 'WMI', 'CCMLogs', 'Health Check'],
    code: `Write-Host "=== SCCM CLIENT HEALTH CHECK ($env:COMPUTERNAME) ===" -ForegroundColor Cyan

Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, BuildNumber | Format-List

try {
    $Client = Get-CimInstance -Namespace root\\ccm -ClassName SMS_Client -ErrorAction Stop
    Write-Host "Client Installed : YES ($($Client.ClientVersion))" -ForegroundColor Green
} catch {
    Write-Host "Client Installed : NO" -ForegroundColor Red
}

@("CcmExec", "BITS", "Winmgmt", "wuauserv") | ForEach-Object {
    $svc = Get-Service -Name $_ -ErrorAction SilentlyContinue
    if ($svc) {
        $startMode = (Get-CimInstance Win32_Service -Filter "Name='$_'").StartMode
        [PSCustomObject]@{ Service = $svc.Name; Status = $svc.Status; StartType = $startMode }
    }
} | Format-Table -AutoSize

$CCMReg = Get-ItemProperty "HKLM:\\SOFTWARE\\Microsoft\\CCM" -ErrorAction SilentlyContinue
if ($CCMReg) {
    Write-Host "ClientID: $($CCMReg.ClientID) | SiteCode: $($CCMReg.SMSLastSiteCode)"
}

Get-CimInstance -Namespace root\\ccm\\LocationServices -ClassName SMS_ActiveMPCandidate -ErrorAction SilentlyContinue |
    Select-Object Server, IsAssigned, Locality | Format-Table -AutoSize

Get-ChildItem Cert:\\LocalMachine\\SMS -ErrorAction SilentlyContinue |
    Select-Object Subject, Thumbprint, NotAfter | Format-Table -AutoSize

@("root\\ccm", "root\\ccm\\policy", "root\\ccm\\LocationServices", "root\\ccm\\SoftMgmtAgent") | ForEach-Object {
    try {
        Get-CimInstance -Namespace $_ -ClassName __Namespace -ErrorAction Stop | Out-Null
        Write-Host "$_ : OK" -ForegroundColor Green
    } catch { Write-Host "$_ : FAILED" -ForegroundColor Red }
}

$Cache = Get-CimInstance -Namespace root\\ccm\\SoftMgmtAgent -ClassName CacheConfig -ErrorAction SilentlyContinue
if ($Cache) { Write-Host "CCMCache: $($Cache.Location) ($($Cache.Size) MB)" }

@("ClientIDManagerStartup.log", "LocationServices.log", "CCMMessaging.log") | ForEach-Object {
    $p = Join-Path "$env:windir\\CCM\\Logs" $_
    Write-Host "\`n--- $_ (Tail 10) ---" -ForegroundColor Yellow
    if (Test-Path $p) { Get-Content $p -Tail 10 } else { Write-Host "Not found." -ForegroundColor Red }
}`,
  },
  {
    id: 'sccm-client-activity-detection',
    fileName: 'Test-CMClientActivityDetection.ps1',
    title: 'SCCM Client Activity Compliance Detection',
    category: 'SCCM / MECM',
    targetPlatform: 'SCCM Configuration Item / Detection Script',
    description:
      'Lightweight detection script verifying CcmExec service presence and active scheduler history entries in root\\ccm\\scheduler.',
    resolves:
      'Enables automated compliance baseline detection (exit 0/1) for silent or unresponsive SCCM clients.',
    explanation: [
      'Step 1: Checks whether the CcmExec Windows service is present on the endpoint.',
      'Step 2: Queries CCM_Scheduler_History in root\\ccm\\scheduler.',
      'Step 3: Returns "healthy" (exit 0) if 8 or more scheduled task records exist, otherwise outputs "dead" (exit 1) to trigger remediation.',
    ],
    prerequisites: ['Windows endpoint with SCCM client'],
    parameters: [],
    tags: ['SCCM', 'Detection', 'Compliance Baseline', 'WMI'],
    code: `$CCMService = Get-Service CcmExec -ErrorAction SilentlyContinue
if (-not $CCMService) {
    Write-Output "dead"
    exit 1
}

$Schedules = Get-CimInstance -Namespace root\\ccm\\scheduler -ClassName CCM_Scheduler_History -ErrorAction SilentlyContinue
if (($Schedules | Measure-Object).Count -lt 8) {
    Write-Output "dead"
    exit 1
}

Write-Output "healthy"
exit 0`,
  },
  {
    id: 'sccm-deployment-statistics',
    fileName: 'Get-CMDeploymentStatistics.ps1',
    title: 'SCCM Application & Package Deployment Statistics',
    category: 'SCCM / MECM',
    targetPlatform: 'SCCM Site Server / SMS Provider',
    description:
      'Queries SMS_DeploymentSummary WMI class for a given PackageID and calculates per-collection Success, In Progress, Error, Unknown, and Success %.',
    resolves:
      'Provides immediate rollout visibility across targeted collections without waiting for SSRS reporting or clicking through Monitoring nodes.',
    explanation: [
      'Step 1: Connects to root\\SMS\\site_<SiteCode> on the SMS Provider and filters SMS_DeploymentSummary by PackageID.',
      'Step 2: Computes Success % rounded to 2 decimal places whenever NumberTargeted > 0.',
      'Step 3: Displays interactive sortable results in Out-GridView (or pipeline table).',
    ],
    prerequisites: ['SCCM Read-Only Analyst or higher RBAC', 'WMI access to SMS Provider'],
    parameters: [
      { name: '-PackageID', type: 'string', description: 'SCCM Package or Application PackageID (e.g. PS10012A).' },
      { name: '-SiteCode', type: 'string', description: 'SCCM Site Code.' },
      { name: '-ProviderMachineName', type: 'string', description: 'SMS Provider FQDN.' },
    ],
    tags: ['SCCM', 'Deployments', 'Statistics', 'Reporting', 'WMI'],
    code: `param(
    [Parameter(Mandatory)][string]$PackageID,
    [string]$SiteCode = "PS1",
    [string]$ProviderMachineName = "sccm-primary.corp.local"
)

$Deployments = Get-CimInstance -ComputerName $ProviderMachineName \`
    -Namespace "root/SMS/site_$SiteCode" \`
    -ClassName SMS_DeploymentSummary |
    Where-Object { $_.PackageID -eq $PackageID }

$Results = foreach ($Deployment in $Deployments) {
    $SuccessPct = if ($Deployment.NumberTargeted -gt 0) {
        [Math]::Round(($Deployment.NumberSuccess / $Deployment.NumberTargeted) * 100, 2)
    } else { 0 }

    [PSCustomObject]@{
        Collection = $Deployment.CollectionName
        Targeted   = $Deployment.NumberTargeted
        Success    = $Deployment.NumberSuccess
        InProgress = $Deployment.NumberInProgress
        Error      = $Deployment.NumberErrors
        Unknown    = $Deployment.NumberUnknown
        SuccessPct = "$SuccessPct %"
    }
}

$Results | Out-GridView -Title "Deployment Statistics - $PackageID"`,
  },
  {
    id: 'sccm-change-limiting-collection',
    fileName: 'Set-CMCollectionLimitingBatch.ps1',
    title: 'Batch Update SCCM Limiting Collections',
    category: 'SCCM / MECM',
    targetPlatform: 'SCCM Admin Console (CMSite Provider)',
    description:
      'Reads a CSV list of SCCM device collections, updates their Limiting Collection ID in bulk, and writes an audit report of Old vs. New limiting collections.',
    resolves:
      'Streamlines collection governance and hierarchy refactoring across dozens of collections with full rollback audit logging.',
    explanation: [
      'Step 1: Imports collection names from CSV and initializes a timestamped CSV audit log.',
      'Step 2: Records each collection’s current LimitToCollectionName prior to modification.',
      'Step 3: Applies Set-CMCollection with the target LimitingCollectionID and logs the verified updated value.',
    ],
    prerequisites: ['ConfigurationManager module', 'Collection Modify permissions'],
    parameters: [
      { name: '-CollectionsCsv', type: 'string', description: 'CSV containing a "Name" column of collections.' },
      { name: '-NewLimitingCollectionID', type: 'string', description: 'Target limiting Collection ID (e.g. PS10000A).' },
    ],
    tags: ['SCCM', 'Collections', 'Governance', 'Bulk Edit'],
    code: `param(
    [string]$CollectionsCsv = "C:\\Temp\\SCCM_Collections\\collections.csv",
    [Parameter(Mandatory)][string]$NewLimitingCollectionID
)

$today = Get-Date -Format "yyyy-MM-dd_HH-mm"
$reportDir = "C:\\Temp\\SCCM_Collections"
New-Item -ItemType Directory -Force -Path $reportDir | Out-Null
$reportPath = Join-Path $reportDir "LimitingReport_$today.csv"

$collections = Import-Csv -Path $CollectionsCsv
$results = foreach ($col in $collections) {
    $current = Get-CMCollection -Name $col.Name
    $oldLim = $current.LimitToCollectionName
    Set-CMCollection -InputObject $current -LimitingCollectionID $NewLimitingCollectionID
    $newLim = (Get-CMCollection -Name $col.Name).LimitToCollectionName

    [PSCustomObject]@{
        CollectionName        = $col.Name
        OldLimitingCollection = $oldLim
        NewLimitingCollection = $newLim
    }
}

$results | Export-Csv -Path $reportPath -NoTypeInformation -Encoding UTF8
Write-Host "Report saved to $reportPath" -ForegroundColor Green`,
  },
  {
    id: 'sccm-export-collections-audit',
    fileName: 'Export-CMCollectionsAudit.ps1',
    title: 'Export SCCM Device Collections, Dependencies & Counts',
    category: 'SCCM / MECM',
    targetPlatform: 'SCCM Admin Console (CMSite Provider)',
    description:
      'Exports all SCCM Device Collections including Collection ID, Limiting Collection, Member Count, and Collection Dependencies to CSV.',
    resolves:
      'Provides full visibility into collection sprawl, dependency chains, and empty/unused collections before cleanup.',
    explanation: [
      'Step 1: Queries all Device collections via Get-CMCollection -CollectionType Device.',
      'Step 2: Retrieves dependent collections for each CollectionID using Get-CMCollectionDependency.',
      'Step 3: Writes structured metadata to a timestamped CSV report.',
    ],
    prerequisites: ['ConfigurationManager module', 'CMSite drive connected'],
    parameters: [],
    tags: ['SCCM', 'Collections', 'Audit', 'CSV Export'],
    code: `$today = Get-Date -Format "yyyy-MM-dd_HH-mm"
$outDir = "C:\\Temp\\SCCM_Collections"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null
$reportPath = Join-Path $outDir "AllCollections_$today.csv"

$allColl = Get-CMCollection -CollectionType Device
$report = foreach ($coll in $allColl) {
    $deps = (Get-CMCollectionDependency -Id $coll.CollectionID).DependencyCollectionName -join "; "
    [PSCustomObject]@{
        Name               = $coll.Name
        CollectionID       = $coll.CollectionID
        LimitingCollection = $coll.LimitToCollectionName
        MemberCount        = $coll.LocalMemberCount
        Dependencies       = $deps
    }
}

$report | Export-Csv -Path $reportPath -NoTypeInformation -Encoding UTF8
Write-Host "Exported $($report.Count) collections to $reportPath" -ForegroundColor Cyan`,
  },
  {
    id: 'sccm-device-collection-membership',
    fileName: 'Get-CMDeviceCollectionMemberships.ps1',
    title: 'Audit All SCCM Collections for a List of Devices',
    category: 'SCCM / MECM',
    targetPlatform: 'SCCM / WMI SMS Provider',
    description:
      'Queries SMS_FullCollectionMembership via WMI for every hostname in a CSV and reports each collection name, ID, limiting collection, and member count.',
    resolves:
      'Answers "which deployments or maintenance windows apply to these servers?" in seconds.',
    explanation: [
      'Step 1: Reads target hostnames/server names from an input CSV.',
      'Step 2: Joins SMS_FullCollectionMembership with SMS_Collection via WQL on the SMS Provider.',
      'Step 3: Enriches each matched collection with its ID, Limiting Collection, and MemberCount, exporting to CSV.',
    ],
    prerequisites: ['ConfigurationManager module', 'WMI access to SMS Provider'],
    parameters: [
      { name: '-InputCsv', type: 'string', description: 'CSV with a "Name" column of devices/servers.' },
      { name: '-SiteCode', type: 'string', description: 'SCCM Site Code.' },
      { name: '-SccmServer', type: 'string', description: 'SMS Provider hostname.' },
    ],
    tags: ['SCCM', 'WQL', 'Server Audit', 'Collection Membership'],
    code: `param(
    [string]$InputCsv = "C:\\Temp\\devices.csv",
    [string]$SiteCode = "PS1",
    [string]$SccmServer = "sccm-primary.corp.local"
)

$today = Get-Date -Format "yyyy-MM-dd_HH-mm"
$reportPath = "C:\\Temp\\DeviceMemberships_$today.csv"
$devices = Import-Csv -Path $InputCsv

$output = foreach ($dev in $devices) {
    $name = $dev.Name
    $wql = "SELECT SMS_Collection.* FROM SMS_FullCollectionMembership, SMS_Collection WHERE Name = '$name' AND SMS_FullCollectionMembership.CollectionID = SMS_Collection.CollectionID"
    $cols = Get-CimInstance -ComputerName $SccmServer -Namespace "root/SMS/site_$SiteCode" -Query $wql

    foreach ($c in $cols) {
        [PSCustomObject]@{
            DeviceName         = $name
            CollectionName     = $c.Name
            CollectionID       = $c.CollectionID
            LimitingCollection = $c.LimitToCollectionName
            MemberCount        = $c.MemberCount
        }
    }
}

$output | Export-Csv -Path $reportPath -NoTypeInformation -Encoding UTF8
Write-Host "Done: $reportPath" -ForegroundColor Green`,
  },

  // ============================================================================
  // 2. ACTIVE DIRECTORY & USERS
  // ============================================================================
  {
    id: 'ad-move-ou-gui',
    fileName: 'Move-ADComputersGraphical.ps1',
    title: 'Active Directory Bulk Move-OU Graphical Tool',
    category: 'Active Directory',
    targetPlatform: 'Windows + RSAT ActiveDirectory Module',
    description:
      'WinForms GUI enabling administrators to paste hostnames or import a .txt list, move computer objects to a target OU, and automatically stamp a source-to-target audit description.',
    resolves:
      'Replaces error-prone manual ADUC drag-and-drop operations and preserves a timestamped OU migration trail in the AD Description attribute.',
    explanation: [
      'Step 1: Renders a System.Windows.Forms dialog with Target OU input, multi-line hostname box, and .txt file import.',
      'Step 2: Resolves each computer’s DistinguishedName and extracts its original source OU.',
      'Step 3: Calls Move-ADObject to the target OU and updates the computer Description with the source OU and timestamp.',
    ],
    prerequisites: ['RSAT ActiveDirectory module', 'Delegated OU Move & Write Description rights'],
    parameters: [],
    tags: ['Active Directory', 'WinForms GUI', 'OU Migration', 'Audit'],
    code: `Add-Type -AssemblyName System.Windows.Forms
Import-Module ActiveDirectory

$form = New-Object System.Windows.Forms.Form -Property @{
    Text = "Move AD Computers to OU"; Size = New-Object System.Drawing.Size(500, 350); StartPosition = "CenterScreen"
}

$ouLabel = New-Object System.Windows.Forms.Label -Property @{ Text = "Target OU (e.g. OU=Workstations,DC=corp,DC=local):"; AutoSize = $true; Location = "10,20" }
$ouBox   = New-Object System.Windows.Forms.TextBox -Property @{ Size = "460,20"; Location = "10,45" }
$compLbl = New-Object System.Windows.Forms.Label -Property @{ Text = "Computer Names (comma/newline-separated):"; AutoSize = $true; Location = "10,80" }
$compBox = New-Object System.Windows.Forms.TextBox -Property @{ Multiline = $true; ScrollBars = "Vertical"; Size = "460,100"; Location = "10,105" }

$importBtn = New-Object System.Windows.Forms.Button -Property @{ Text = "Import .txt"; Size = "150,30"; Location = "10,215" }
$importBtn.Add_Click({
    $dlg = New-Object System.Windows.Forms.OpenFileDialog -Property @{ Filter = "Text Files (*.txt)|*.txt" }
    if ($dlg.ShowDialog() -eq "OK") { $compBox.Text = (Get-Content $dlg.FileName) -join "\`r\`n" }
})

$submitBtn = New-Object System.Windows.Forms.Button -Property @{ Text = "Move Devices"; Size = "150,30"; Location = "320,215" }
$submitBtn.Add_Click({
    $targetOU = $ouBox.Text.Trim()
    $computers = $compBox.Text -split "[\`r\`n,]+" | ForEach-Object { $_.Trim() } | Where-Object { $_ }
    foreach ($comp in $computers) {
        try {
            $adObj = Get-ADComputer -Identity $comp -Properties DistinguishedName -ErrorAction Stop
            $sourceOU = ($adObj.DistinguishedName -split ",", 2)[1]
            Move-ADObject -Identity $adObj.DistinguishedName -TargetPath $targetOU -ErrorAction Stop
            $ts = Get-Date -Format "yyyy-MM-dd HH:mm"
            Set-ADComputer -Identity $comp -Description "Moved from $sourceOU to $targetOU on $ts"
        } catch {
            [System.Windows.Forms.MessageBox]::Show("Failed '$comp': $_", "Error", "OK", "Error")
        }
    }
    [System.Windows.Forms.MessageBox]::Show("Batch move completed.", "Done", "OK", "Information")
})

$form.Controls.AddRange(@($ouLabel, $ouBox, $compLbl, $compBox, $importBtn, $submitBtn))
[void]$form.ShowDialog()`,
  },
  {
    id: 'ad-disable-archive-pcs',
    fileName: 'Disable-And-ArchiveComputers.ps1',
    title: 'Disable Stale AD Computers & Move to Archive OU',
    category: 'Active Directory',
    targetPlatform: 'Windows + RSAT ActiveDirectory Module',
    description:
      'Reads stale computer names from CSV, disables each AD computer account, moves it to a designated Archive OU, stamps the move date, and logs outcomes to CSV.',
    resolves:
      'Standardizes the quarantine phase of monthly AD hygiene before permanent object deletion.',
    explanation: [
      'Step 1: Imports target hostnames from CSV and initializes an audit log.',
      'Step 2: Verifies each computer exists in Active Directory via Get-ADComputer.',
      'Step 3: Disables the account, moves it to the Archive OU, updates the Description with the archive date, and records Yes/No status.',
    ],
    prerequisites: ['RSAT ActiveDirectory module', 'AD computer disable & move permissions'],
    parameters: [
      { name: '-InputCsv', type: 'string', description: 'CSV file with a "Name" column.' },
      { name: '-TargetOU', type: 'string', description: 'DistinguishedName of the Archive OU.' },
    ],
    tags: ['Active Directory', 'Hygiene', 'Archive OU', 'Quarantine'],
    code: `param(
    [string]$InputCsv = "C:\\Temp\\Inactive\\stale_devices.csv",
    [string]$TargetOU = "OU=Archive,OU=Computers,DC=corp,DC=local"
)

Import-Module ActiveDirectory
$today = Get-Date -Format "yyyy-MM-dd"
$reportPath = "C:\\Temp\\Inactive\\Disabled_Archived_$today.csv"
New-Item -ItemType Directory -Force -Path (Split-Path $reportPath) | Out-Null

$computers = Import-Csv -Path $InputCsv
$results = foreach ($entry in $computers) {
    $name = $entry.Name
    $adComp = Get-ADComputer -Filter "Name -eq '$name'" -ErrorAction SilentlyContinue
    if (-not $adComp) {
        [PSCustomObject]@{ ComputerName = $name; Disabled = "No"; Moved = "No"; Comment = "Not found in AD" }
        continue
    }

    $disabled = "No"; $moved = "No"; $comment = "Success"
    try {
        Disable-ADAccount -Identity $adComp -ErrorAction Stop
        $disabled = "Yes"
        Move-ADObject -Identity $adComp.DistinguishedName -TargetPath $TargetOU -ErrorAction Stop
        Set-ADComputer -Identity $name -Description "Archived and disabled on $today"
        $moved = "Yes"
    } catch {
        $comment = $_.Exception.Message
    }

    [PSCustomObject]@{ ComputerName = $name; Disabled = $disabled; Moved = $moved; Comment = $comment }
}

$results | Export-Csv -Path $reportPath -NoTypeInformation -Encoding UTF8
Write-Host "Archive report saved to $reportPath" -ForegroundColor Cyan`,
  },
  {
    id: 'ad-delete-archived-save-laps',
    fileName: 'Remove-ArchivedComputersSaveLaps.ps1',
    title: 'Safely Delete Archived AD PCs & Preserve LAPS Password',
    category: 'Active Directory',
    targetPlatform: 'Windows + RSAT ActiveDirectory Module',
    description:
      'Safety-gated decommissioning script: verifies a device is BOTH disabled AND located inside the Archive OU, saves its last LAPS password to a CSV audit file, and only then deletes the AD object.',
    resolves:
      'Prevents accidental deletion of active production machines while retaining emergency LAPS recovery credentials in case an offline machine re-surfaces.',
    explanation: [
      'Step 1: Queries AD for Enabled, DistinguishedName, and LAPS attribute (ms-Mcs-AdmPwd / msLAPS-Password).',
      'Step 2: Enforces dual safety guard: Enabled -eq $false AND DistinguishedName matches the Archive OU.',
      'Step 3: Records the LAPS credential into an export array before executing Remove-ADObject, skipping any non-archived or enabled machines.',
    ],
    prerequisites: ['RSAT ActiveDirectory module', 'AD Delete Computer & Read LAPS permissions'],
    parameters: [
      { name: '-InputCsv', type: 'string', description: 'CSV containing "Name" column of candidate devices.' },
      { name: '-ArchiveOU', type: 'string', description: 'Archive OU DistinguishedName guard.' },
    ],
    tags: ['Active Directory', 'LAPS', 'Decommission', 'Safety Guard'],
    code: `param(
    [string]$InputCsv = "C:\\Temp\\Inactive\\archived_devices.csv",
    [string]$ArchiveOU = "OU=Archive,OU=Computers,DC=corp,DC=local"
)

Import-Module ActiveDirectory
$today = Get-Date -Format "yyyy-MM-dd"
$outputCsv = "C:\\Temp\\Inactive\\Deleted_Report_$today.csv"
$devices = Import-Csv -Path $InputCsv

$results = foreach ($dev in $devices) {
    $name = $dev.Name
    $laps = ""
    $status = ""

    try {
        $adDevice = Get-ADComputer -Filter "Name -eq '$name'" -Properties Enabled, DistinguishedName, ms-Mcs-AdmPwd -ErrorAction Stop
        if ($adDevice) {
            $laps = $adDevice.'ms-Mcs-AdmPwd'
            if ($adDevice.Enabled -eq $false -and $adDevice.DistinguishedName -like "*$ArchiveOU*") {
                Remove-ADObject -Identity $adDevice.DistinguishedName -Confirm:$false -Recursive
                $status = "Deleted"
            } else {
                $status = "Skipped (Must be Disabled AND in Archive OU)"
            }
        } else {
            $status = "Not Found"
        }
    } catch {
        $status = "Error: $($_.Exception.Message)"
    }

    [PSCustomObject]@{ HostName = $name; LAPSBackup = $laps; Status = $status }
}

$results | Export-Csv -Path $outputCsv -NoTypeInformation -Encoding UTF8
Write-Output "Results written to: $outputCsv"`,
  },
  {
    id: 'ad-sccm-inactive-45days',
    fileName: 'Get-InactiveDevicesCrossAudit.ps1',
    title: 'SCCM + AD Inactive Devices Report (45+ Days)',
    category: 'Active Directory',
    targetPlatform: 'SCCM + ActiveDirectory Modules',
    description:
      'Cross-references SCCM collection members with Active Directory LastLogonDate, excluding VDI, already-archived disabled objects, and protected exclusion lists.',
    resolves:
      'Generates accurate 45-day inactivity KRI/hygiene reports enriched with Manufacturer, Model, Serial Number, OS Build, OU, and Last Logon User.',
    explanation: [
      'Step 1: Pulls member devices from the target SCCM collection (e.g., All Workstations).',
      'Step 2: Skips protected/kiosk/BCP devices in the exclusion array and queries SMS_G_System_COMPUTER_SYSTEM for hardware model/manufacturer.',
      'Step 3: Queries AD for LastLogonDate, Enabled, and OU; filters out VDI patterns and already-disabled Archive OU devices.',
      'Step 4: Exports devices exceeding the inactivity threshold (45 days) to a timestamped CSV report.',
    ],
    prerequisites: ['ConfigurationManager & ActiveDirectory modules', 'WMI access to SMS Provider'],
    parameters: [
      { name: '-TargetCollection', type: 'string', description: 'SCCM Collection to audit.' },
      { name: '-InactiveDays', type: 'int', description: 'Threshold in days (default: 45).' },
    ],
    tags: ['SCCM', 'Active Directory', 'KRI Report', 'Inactivity Audit'],
    code: `param(
    [string]$TargetCollection = "All Workstations",
    [string]$SiteCode = "PS1",
    [string]$SccmServer = "sccm-primary.corp.local",
    [int]$InactiveDays = 45,
    [string[]]$ExcludedDevices = @("KIOSK-01", "BOARDROOM-01")
)

$dateStr = Get-Date -Format "yyyy-MM-dd_HH-mm"
$outCsv  = "C:\\Temp\\InactiveDevices_\${InactiveDays}d_$dateStr.csv"
$today   = Get-Date

$members = Get-CMCollectionMember -CollectionName $TargetCollection |
    Select-Object Name, SerialNumber, DeviceOSBuild, LastLogonUser

$report = foreach ($m in $members) {
    if ($ExcludedDevices -contains $m.Name.ToUpper()) { continue }

    $ad = Get-ADComputer -Identity $m.Name -Properties LastLogonDate, Enabled, DistinguishedName -ErrorAction SilentlyContinue
    if (-not $ad -or -not $ad.LastLogonDate) { continue }

    $ou = ($ad.DistinguishedName -split ',', 2)[1]
    if ($ou -like "*Archive*" -and $ad.Enabled -eq $false) { continue }
    if ($m.Name -like "*-vdi-*") { continue }

    $daysInactive = ($today - $ad.LastLogonDate).Days
    if ($daysInactive -ge $InactiveDays) {
        $dev = Get-CMDevice -Name $m.Name -Fast
        $hw  = Get-CimInstance -ComputerName $SccmServer -Namespace "root\\SMS\\site_$SiteCode" \`
               -Query "SELECT Manufacturer, Model FROM SMS_G_System_COMPUTER_SYSTEM WHERE ResourceID = '$($dev.ResourceID)'"

        [PSCustomObject]@{
            Name           = $m.Name
            Manufacturer   = $hw.Manufacturer
            Model          = $hw.Model
            OU             = $ou
            LastLogonUser  = $m.LastLogonUser
            LastLogonDate  = $ad.LastLogonDate
            DaysInactive   = $daysInactive
            Enabled        = $ad.Enabled
            SerialNumber   = $m.SerialNumber
            OSBuild        = $m.DeviceOSBuild
        }
    }
}

$report | Export-Csv -Path $outCsv -NoTypeInformation -Encoding UTF8
Write-Host "Exported $($report.Count) inactive devices to $outCsv"`,
  },
  {
    id: 'ad-backup-all-gpos',
    fileName: 'Backup-AllGPOs.ps1',
    title: 'Automated Domain Group Policy (GPO) Backup',
    category: 'Active Directory',
    targetPlatform: 'Windows Server / RSAT GroupPolicy Module',
    description:
      'Enumerates every Group Policy Object in the Active Directory domain and creates an isolated folder backup for each GPO.',
    resolves:
      'Safeguards domain configurations before major GPO edits, OS upgrades, or policy cleanups.',
    explanation: [
      'Step 1: Creates the root backup directory (e.g., C:\\GPOBackups\\<Date>) if missing.',
      'Step 2: Retrieves all domain GPOs with Get-GPO -All.',
      'Step 3: Creates a dedicated subfolder per GPO DisplayName and executes Backup-GPO.',
    ],
    prerequisites: ['GroupPolicy PowerShell module (GPMC)', 'Domain GPO Read/Backup rights'],
    parameters: [
      { name: '-BackupRoot', type: 'string', description: 'Root destination path for GPO backups.' },
    ],
    tags: ['GPO', 'Backup', 'Disaster Recovery', 'Active Directory'],
    code: `param(
    [string]$BackupRoot = "C:\\GPOBackups\\$(Get-Date -Format 'yyyy-MM-dd')"
)

Import-Module GroupPolicy -ErrorAction Stop
if (-not (Test-Path -Path $BackupRoot)) {
    New-Item -ItemType Directory -Path $BackupRoot -Force | Out-Null
}

foreach ($gpo in (Get-GPO -All)) {
    $safeName = $gpo.DisplayName -replace '[\\\\/:*?"<>|]', '_'
    $gpoPath = Join-Path -Path $BackupRoot -ChildPath $safeName
    New-Item -ItemType Directory -Path $gpoPath -Force | Out-Null
    Backup-GPO -Guid $gpo.Id -Path $gpoPath | Out-Null
    Write-Host "Backed up: $($gpo.DisplayName)" -ForegroundColor Green
}`,
  },
  {
    id: 'ad-export-group-members',
    fileName: 'Export-ADGroupMembersDetails.ps1',
    title: 'Export AD Group Members with Resolved Line Managers',
    category: 'Active Directory',
    targetPlatform: 'Windows + RSAT ActiveDirectory Module',
    description:
      'Recursively enumerates members of one or more AD security groups and exports SamAccountName, DisplayName, Email, Department, and resolved Line Manager DisplayName.',
    resolves:
      'Accelerates quarterly RBAC access reviews and application owner recertification audits.',
    explanation: [
      'Step 1: Runs Get-ADGroupMember -Recursive for each specified security group and filters for user objects.',
      'Step 2: Queries SamAccountName, DisplayName, Mail, Department, and Manager attributes.',
      'Step 3: Resolves the Manager DistinguishedName into a human-readable DisplayName and exports to CSV.',
    ],
    prerequisites: ['RSAT ActiveDirectory module'],
    parameters: [
      { name: '-Groups', type: 'string[]', description: 'Array of AD Group names to audit.' },
      { name: '-OutputFile', type: 'string', description: 'Destination CSV file path.' },
    ],
    tags: ['Active Directory', 'RBAC Audit', 'Group Members', 'CSV'],
    code: `param(
    [string[]]$Groups = @("APP_ADMINS", "APP_VIEWERS"),
    [string]$OutputFile = "C:\\Temp\\AD_Group_Members.csv"
)

Import-Module ActiveDirectory
$Results = foreach ($Group in $Groups) {
    Get-ADGroupMember -Identity $Group -Recursive |
        Where-Object { $_.objectClass -eq "user" } |
        Get-ADUser -Properties SamAccountName, DisplayName, Mail, Department, Manager |
        ForEach-Object {
            $ManagerName = if ($_.Manager) {
                (Get-ADUser $_.Manager -Properties DisplayName).DisplayName
            } else { $null }

            [PSCustomObject]@{
                GroupName      = $Group
                SamAccountName = $_.SamAccountName
                DisplayName    = $_.DisplayName
                Email          = $_.Mail
                Department     = $_.Department
                LineManager    = $ManagerName
            }
        }
}

$Results | Export-Csv -Path $OutputFile -NoTypeInformation -Encoding UTF8
Write-Host "Exported to $OutputFile"`,
  },
  {
    id: 'ad-user-status-audit',
    fileName: 'Get-ADUsersStatusAudit.ps1',
    title: 'Bulk AD User Existence, Status & Email Lookup',
    category: 'Active Directory',
    targetPlatform: 'Windows + RSAT ActiveDirectory Module',
    description:
      'Checks a CSV list of usernames for AD existence, Enabled/Disabled state, EmailAddress, DisplayName, Department, and Manager.',
    resolves:
      'Automates HR/IT reconciliation when auditing large user lists for licensing or access cleanup.',
    explanation: [
      'Step 1: Imports usernames from a CSV file.',
      'Step 2: Queries Get-ADUser for Enabled, EmailAddress, DisplayName, Department, and Manager.',
      'Step 3: Flags missing accounts cleanly as "User Not Found" without halting the batch and exports to CSV.',
    ],
    prerequisites: ['RSAT ActiveDirectory module'],
    parameters: [
      { name: '-InputCsv', type: 'string', description: 'CSV with a "UserName" column.' },
      { name: '-OutputCsv', type: 'string', description: 'Output CSV path.' },
    ],
    tags: ['Active Directory', 'User Audit', 'IAM', 'CSV'],
    code: `param(
    [string]$InputCsv  = "C:\\Temp\\users.csv",
    [string]$OutputCsv = "C:\\Temp\\AD_User_Status.csv"
)

Import-Module ActiveDirectory
$output = foreach ($row in (Import-Csv -Path $InputCsv)) {
    $username = $row.UserName.Trim()
    try {
        $u = Get-ADUser -Identity $username -Properties Enabled, EmailAddress, DisplayName, Department -ErrorAction Stop
        [PSCustomObject]@{
            UserName     = $username
            Exists       = "Yes"
            Status       = if ($u.Enabled) { "Enabled" } else { "Disabled" }
            DisplayName  = $u.DisplayName
            EmailAddress = $u.EmailAddress
            Department   = $u.Department
        }
    } catch {
        [PSCustomObject]@{
            UserName     = $username
            Exists       = "No"
            Status       = "User Not Found"
            DisplayName  = ""
            EmailAddress = ""
            Department   = ""
        }
    }
}

$output | Export-Csv -Path $OutputCsv -NoTypeInformation -Encoding UTF8
Write-Host "Export completed: $OutputCsv" -ForegroundColor Green`,
  },
  {
    id: 'ad-which-ou-audit',
    fileName: 'Get-ADComputersOUAudit.ps1',
    title: 'Identify Exact AD Organizational Unit for Device List',
    category: 'Active Directory',
    targetPlatform: 'Windows + RSAT ActiveDirectory Module',
    description:
      'Checks whether each computer in a CSV exists in Active Directory, whether it is enabled, and extracts its exact Organizational Unit path.',
    resolves:
      'Rapidly locates misplaced workstations across complex multi-OU Active Directory trees before applying GPOs.',
    explanation: [
      'Step 1: Imports hostnames from CSV.',
      'Step 2: Queries Get-ADComputer for DistinguishedName and Enabled status.',
      'Step 3: Strips the leading CN= segment to isolate the full OU path and exports a clean audit CSV.',
    ],
    prerequisites: ['RSAT ActiveDirectory module'],
    parameters: [
      { name: '-InputCsv', type: 'string', description: 'CSV with a "Name" column.' },
    ],
    tags: ['Active Directory', 'OU Lookup', 'Inventory', 'GPO Targeting'],
    code: `param(
    [string]$InputCsv = "C:\\Temp\\List_Of_PCs.csv"
)

Import-Module ActiveDirectory
$today = Get-Date -Format "yyyy-MM-dd_HH-mm"
$report = "C:\\Temp\\Computers_OU_Audit_$today.csv"

$results = foreach ($pc in (Import-Csv -Path $InputCsv)) {
    $name = $pc.Name.Trim()
    try {
        $comp = Get-ADComputer -Identity $name -Properties DistinguishedName, Enabled -ErrorAction Stop
        $ou = ($comp.DistinguishedName -split ',', 2)[1]
        [PSCustomObject]@{ ComputerName = $name; ExistsInAD = "Yes"; Enabled = $comp.Enabled; OU = $ou }
    } catch {
        [PSCustomObject]@{ ComputerName = $name; ExistsInAD = "No"; Enabled = $null; OU = "N/A" }
    }
}

$results | Export-Csv -Path $report -NoTypeInformation -Encoding UTF8
Write-Host "OU audit saved to $report" -ForegroundColor Cyan`,
  },

  // ============================================================================
  // 3. SECURITY, LAPS & BITLOCKER
  // ============================================================================
  {
    id: 'sec-laps-gui',
    fileName: 'Get-LapsGui.ps1',
    title: 'Enhanced Windows LAPS Password Lookup GUI',
    category: 'Security & LAPS',
    targetPlatform: 'Windows + LAPS PowerShell Module',
    description:
      'Clean WinForms GUI allowing authorized helpdesk and sysadmin engineers to retrieve a workstation’s Windows LAPS password and expiration timestamp in large legible font.',
    resolves:
      'Speeds up break-glass local administrator elevation without opening ADUC or running repeated CLI queries.',
    explanation: [
      'Step 1: Builds a fixed-size Windows Forms dialog with Hostname input, large read-only Password output box, and Expiry Date field.',
      'Step 2: Binds the Enter key (AcceptButton) to invoke Get-LapsADPassword -AsPlainText.',
      'Step 3: Displays both the current LAPS password and ExpirationTimestamp cleanly, handling missing records gracefully.',
    ],
    prerequisites: ['Windows LAPS module (LAPS)', 'AD Read LAPS Password delegation'],
    parameters: [],
    tags: ['LAPS', 'WinForms GUI', 'Security', 'Helpdesk'],
    code: `Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

$form = New-Object System.Windows.Forms.Form -Property @{
    Text = "Enhanced LAPS Lookup"; Size = "500,235"; FormBorderStyle = "FixedDialog"; StartPosition = "CenterScreen"
}

$lblHost   = New-Object System.Windows.Forms.Label -Property @{ Text = "Hostname:"; Location = "20,20"; Size = "95,20" }
$lblPass   = New-Object System.Windows.Forms.Label -Property @{ Text = "Password:"; Location = "20,60"; Size = "95,20" }
$lblExpiry = New-Object System.Windows.Forms.Label -Property @{ Text = "Expiry Date:"; Location = "20,125"; Size = "95,20" }

$txtHost   = New-Object System.Windows.Forms.TextBox -Property @{ Location = "120,20"; Size = "345,20" }
$txtPass   = New-Object System.Windows.Forms.TextBox -Property @{ Location = "120,55"; Size = "345,40"; Font = New-Object System.Drawing.Font("Consolas", 18); ReadOnly = $true }
$txtExpiry = New-Object System.Windows.Forms.TextBox -Property @{ Location = "120,125"; Size = "345,20"; ReadOnly = $true }

$btnGet = New-Object System.Windows.Forms.Button -Property @{ Text = "Get Password"; Location = "190,158"; Size = "120,30" }
$form.AcceptButton = $btnGet

$btnGet.Add_Click({
    $hostName = $txtHost.Text.Trim()
    if ([string]::IsNullOrWhiteSpace($hostName)) { $txtPass.Text = "Enter a hostname."; return }
    try {
        $laps = Get-LapsADPassword -Identity $hostName -AsPlainText -ErrorAction Stop
        $txtPass.Text   = if ($laps.Password) { $laps.Password } else { "Not found" }
        $txtExpiry.Text = if ($laps.ExpirationTimestamp) { $laps.ExpirationTimestamp.ToString() } else { "N/A" }
    } catch {
        $txtPass.Text   = "Lookup failed / No permission"
        $txtExpiry.Text = ""
    }
})

$form.Controls.AddRange(@($lblHost, $lblPass, $lblExpiry, $txtHost, $txtPass, $txtExpiry, $btnGet))
[void]$form.ShowDialog()`,
  },
  {
    id: 'sec-export-laps-bitlocker',
    fileName: 'Export-LapsAndBitLockerAudit.ps1',
    title: 'Export Latest BitLocker Recovery Keys & LAPS Across OUs',
    category: 'Security & LAPS',
    targetPlatform: 'Windows + RSAT ActiveDirectory Module',
    description:
      'Scans specified Active Directory OUs for the most recent msFVE-RecoveryInformation object per computer, pairs it with LAPS credentials, and exports an encrypted-storage recovery inventory.',
    resolves:
      'Creates an offline disaster-recovery escrow verification report across Laptop, Desktop, and Archive OUs.',
    explanation: [
      'Step 1: Iterates through mapped OUs (Laptops, Desktops, Archive) and queries msFVE-RecoveryInformation objects.',
      'Step 2: Groups recovery objects by computer CN and selects the newest entry by whenCreated.',
      'Step 3: Parses the msFVE-RecoveryGuid byte array into a standard GUID, queries LAPS status, and exports to CSV.',
    ],
    prerequisites: ['RSAT ActiveDirectory module', 'Delegated read rights to BitLocker & LAPS attributes'],
    parameters: [
      { name: '-OutputCsv', type: 'string', description: 'Output CSV file path (handle securely).' },
    ],
    tags: ['BitLocker', 'LAPS', 'Active Directory', 'Disaster Recovery'],
    code: `param(
    [string]$OutputCsv = "C:\\Temp\\LAPS_BitLocker_Export.csv"
)

Import-Module ActiveDirectory
$OUs = @{
    "OU=Laptops,DC=corp,DC=local"  = "Laptop"
    "OU=Desktops,DC=corp,DC=local" = "Desktop"
    "OU=Archive,DC=corp,DC=local"  = "Archive"
}

$result = foreach ($OU in $OUs.Keys) {
    $deviceType = $OUs[$OU]
    $bitlockerArr = Get-ADObject -SearchBase $OU -Filter { objectClass -eq 'msFVE-RecoveryInformation' } \`
        -Properties msFVE-RecoveryPassword, msFVE-RecoveryGuid, DistinguishedName, whenCreated |
        Group-Object -Property { ($_.DistinguishedName -split ',')[1] -replace '^CN=' } |
        ForEach-Object { $_.Group | Sort-Object whenCreated -Descending | Select-Object -First 1 }

    foreach ($item in $bitlockerArr) {
        $compName = ($item.DistinguishedName -split ',')[1] -replace '^CN='
        $guid = if ($item.'msFVE-RecoveryGuid') { [Guid]::new([byte[]]$item.'msFVE-RecoveryGuid') } else { "N/A" }
        $laps = (Get-ADComputer -Identity $compName -Properties ms-Mcs-AdmPwd -ErrorAction SilentlyContinue).'ms-Mcs-AdmPwd'

        [PSCustomObject]@{
            HostName   = $compName
            PasswordID = $guid
            BitLocker  = $item.'msFVE-RecoveryPassword'
            LAPS       = if ($laps) { $laps } else { "N/A" }
            ParentOU   = $deviceType
        }
    }
}

$result | Export-Csv -Path $OutputCsv -NoTypeInformation -Encoding UTF8
Write-Host "Export complete: $OutputCsv"`,
  },
  {
    id: 'sec-check-laps-bitlocker-status',
    fileName: 'Test-LapsAndBitLockerCompliance.ps1',
    title: 'Verify LAPS & BitLocker Escrow Compliance (Yes/No)',
    category: 'Security & LAPS',
    targetPlatform: 'Windows + ActiveDirectory & AdmPwd.PS Modules',
    description:
      'Checks a CSV list of computers to verify whether both a BitLocker recovery key and a LAPS password are escrowed in Active Directory—without exporting the secrets themselves.',
    resolves:
      'Allows safe security compliance auditing (Yes/No posture) suitable for management dashboards without exposing sensitive keys.',
    explanation: [
      'Step 1: Imports target computer names from CSV.',
      'Step 2: Queries msFVE-RecoveryInformation under each computer’s DistinguishedName.',
      'Step 3: Checks Get-AdmPwdPassword presence and writes safe Yes/No compliance flags to CSV.',
    ],
    prerequisites: ['ActiveDirectory module', 'AdmPwd.PS / LAPS module'],
    parameters: [
      { name: '-InputCsv', type: 'string', description: 'CSV with a "Name" column.' },
    ],
    tags: ['Compliance', 'LAPS', 'BitLocker', 'Audit'],
    code: `param(
    [string]$InputCsv = "C:\\Temp\\LAPS-MBAM\\List_Of_PCs.csv"
)

Import-Module ActiveDirectory
$today = Get-Date -Format "yyyy-MM-dd_HH-mm"
$reportPath = "C:\\Temp\\LAPS-MBAM\\Compliance_$today.csv"
New-Item -ItemType Directory -Force -Path (Split-Path $reportPath) | Out-Null

$report = foreach ($pc in (Import-Csv -Path $InputCsv)) {
    $comp = Get-ADComputer -Identity $pc.Name -ErrorAction SilentlyContinue
    $hasBitLocker = "No"
    $hasLaps = "No"

    if ($comp) {
        $bl = Get-ADObject -Filter 'objectClass -eq "msFVE-RecoveryInformation"' -SearchBase $comp.DistinguishedName -ErrorAction SilentlyContinue
        if ($bl) { $hasBitLocker = "Yes" }

        $laps = Get-AdmPwdPassword -ComputerName $pc.Name -ErrorAction SilentlyContinue
        if ($laps -and $laps.Password) { $hasLaps = "Yes" }
    }

    [PSCustomObject]@{ ComputerName = $pc.Name; LAPS_Escrowed = $hasLaps; BitLocker_Escrowed = $hasBitLocker }
}

$report | Export-Csv -Path $reportPath -NoTypeInformation -Encoding UTF8
Write-Host "Compliance report saved to $reportPath" -ForegroundColor Green`,
  },
  {
    id: 'sec-plaintext-password-finder',
    fileName: 'Find-PlaintextPasswordFiles.ps1',
    title: 'Endpoint Plaintext Credential Audit (SCCM Run Script)',
    category: 'Security & LAPS',
    targetPlatform: 'Windows 10 / 11 Endpoints (SCCM Run Script)',
    description:
      'Scans user Desktop, Documents, and Downloads .txt files for plaintext credential patterns while filtering out common placeholder strings, archives matching findings, and returns a compliance exit code.',
    resolves:
      'Enables InfoSec & Workspace teams to proactively detect and remediate risky plaintext password notes stored on employee endpoints.',
    explanation: [
      'Step 1: Enumerates non-system user profiles under C:\\Users and collects unique .txt files across root, Desktop, Documents, and Downloads.',
      'Step 2: Evaluates each line against credential regex patterns (password=, pwd:, password is, URI credentials) while ignoring false positives and placeholder words.',
      'Step 3: Stages flagged files into a temporary folder, compresses them to an audit ZIP, cleans staging, and outputs the count (Exit 1 if findings > 0, Exit 0 if clean).',
    ],
    prerequisites: ['SYSTEM or Local Administrator context', 'PowerShell 5.1+'],
    parameters: [],
    tags: ['InfoSec', 'Credential Hygiene', 'SCCM Run Script', 'DLP'],
    code: `$OutputZipPath = "C:\\Temp\\$($env:COMPUTERNAME)_Audit.zip"
$StagingDir    = "C:\\Temp\\PasswordAuditStaging_$PID"
$TargetFolders = @("Desktop", "Documents", "Downloads")
$Placeholders  = @("password","passwd","pwd","pass","yourpassword","sample","example","test","temp","default","dummy","placeholder","changeme","admin","root","secret","none","null","n/a")
$SysProfiles   = @("Public","Default","Default User","All Users","defaultuser0","systemprofile","LocalService","NetworkService")

function Test-IsRealValue([string]$Value) {
    if ([string]::IsNullOrWhiteSpace($Value)) { return $false }
    $v = $Value.Trim()
    if ($v.Length -lt 3 -or ($Placeholders -contains $v.ToLower())) { return $false }
    if ($v -match '^(<.*>|\\{.*\\}|\\[.*\\]|\\$\\{.*\\}|%.*%)$' -or $v -match '^[\\.\\*\\-xX]+$') { return $false }
    return $true
}

function Test-FileHasCredential([string]$Path) {
    try { $content = Get-Content -LiteralPath $Path -Raw -ErrorAction Stop } catch { return $false }
    if ($content -notmatch '(?i)(password|passwd|\\bpwd\\b|passphrase)') { return $false }
    foreach ($line in ($content -split "\`r?\`n")) {
        if ($line -match '(?i)\\b(password|passwd|pwd|passphrase)\\b\\s*[=:]\\s*([^;,\\s]+)' -and (Test-IsRealValue $matches[2])) { return $true }
        if ($line -match '(?i)(?:https?|ftp|sftp|ldap|smb)://[^:\\s]+:([^@/\\s]+)@' -and (Test-IsRealValue $matches[1])) { return $true }
    }
    return $false
}

$found = 0
try {
    New-Item -Path "C:\\Temp" -ItemType Directory -Force | Out-Null
    $profiles = Get-ChildItem "C:\\Users" -Directory | Where-Object { $SysProfiles -notcontains $_.Name }
    foreach ($prof in $profiles) {
        $files = @()
        foreach ($f in $TargetFolders) {
            $p = Join-Path $prof.FullName $f
            if (Test-Path $p) { $files += Get-ChildItem -Path $p -Filter "*.txt" -Recurse -File -ErrorAction SilentlyContinue }
        }
        foreach ($file in ($files | Sort-Object FullName -Unique)) {
            if (Test-FileHasCredential $file.FullName) {
                $destDir = Join-Path $StagingDir $prof.Name
                New-Item -Path $destDir -ItemType Directory -Force | Out-Null
                Copy-Item -LiteralPath $file.FullName -Destination (Join-Path $destDir $file.Name) -Force -ErrorAction SilentlyContinue
                $found++
            }
        }
    }
    if ($found -gt 0) {
        Compress-Archive -Path "$StagingDir\\*" -DestinationPath $OutputZipPath -Force
        Write-Output $found; exit 1
    }
    Write-Output 0; exit 0
} finally {
    if (Test-Path $StagingDir) { Remove-Item -LiteralPath $StagingDir -Recurse -Force -ErrorAction SilentlyContinue }
}`,
  },

  // ============================================================================
  // 4. ENDPOINT, INTUNE & OS OPERATIONS
  // ============================================================================
  {
    id: 'intune-device-category-bulk',
    fileName: 'Set-IntuneDeviceCategoryBulk.ps1',
    title: 'Bulk Update Microsoft Intune Device Category via Graph',
    category: 'Endpoint & Intune',
    targetPlatform: 'Microsoft Graph / Intune SDK',
    description:
      'Connects to Microsoft Graph Beta API, retrieves Windows managed devices, matches serial numbers from a CSV file, and assigns the target Intune Device Category.',
    resolves:
      'Automates Intune dynamic group targeting and update-ring segmentation across hundreds of devices.',
    explanation: [
      'Step 1: Authenticates to Microsoft Graph (beta schema) via Connect-MSGraph.',
      'Step 2: Fetches all Windows Intune managed devices and imports reference DeviceSerial values from CSV.',
      'Step 3: Issues an HTTP PUT to deviceManagement/managedDevices/<id>/deviceCategory/$ref for matching serials.',
    ],
    prerequisites: ['Microsoft.Graph.Intune module', 'DeviceManagementManagedDevices.ReadWrite.All scope'],
    parameters: [
      { name: '-CsvPath', type: 'string', description: 'CSV file containing a DeviceSerial column.' },
      { name: '-DeviceCategoryGuid', type: 'string', description: 'Target Intune Device Category GUID.' },
    ],
    tags: ['Microsoft Intune', 'Graph API', 'Device Category', 'Update Rings'],
    code: `param(
    [string]$CsvPath = "C:\\Temp\\IntuneDevices.csv",
    [Parameter(Mandatory)][string]$DeviceCategoryGuid
)

Connect-MSGraph
Update-MSGraphEnvironment -SchemaVersion 'beta'

function Set-IntuneDeviceCategory {
    param([string]$DeviceID, [string]$CategoryID)
    $body = @{ '@odata.id' = "https://graph.microsoft.com/beta/deviceManagement/deviceCategories/$CategoryID" }
    Invoke-MSGraphRequest -HttpMethod PUT -Url "deviceManagement/managedDevices/$DeviceID/deviceCategory/\`$ref" -Content $body
}

$referenceSerials = (Import-Csv -Path $CsvPath).DeviceSerial
$intuneDevices = Get-IntuneManagedDevice | Get-MSGraphAllPages | Where-Object { $_.operatingSystem -eq "Windows" }

foreach ($device in $intuneDevices) {
    if ($referenceSerials -contains $device.serialNumber) {
        Set-IntuneDeviceCategory -DeviceID $device.id -CategoryID $DeviceCategoryGuid
        Write-Host "Updated category for $($device.deviceName) ($($device.serialNumber))" -ForegroundColor Green
    }
}`,
  },
  {
    id: 'endpoint-disk-cleanup',
    fileName: 'Invoke-SystemDiskCleanup.ps1',
    title: 'SCCM SYSTEM-Safe Enterprise Disk Space Cleanup',
    category: 'Endpoint & Intune',
    targetPlatform: 'Windows 10 / 11 Endpoints (SYSTEM Context)',
    description:
      'Reclaims gigabytes of C: drive space silently under SYSTEM context by purging Temp folders, >30-day CCMCache & Windows Update caches, Delivery Optimization cache, Recycle Bin, and hibernation file.',
    resolves:
      'Fixes low-disk-space failures blocking Windows Feature Updates and monthly SCCM patch deployments.',
    explanation: [
      'Step 1: Records free C: space (GB) before cleanup.',
      'Step 2: Clears user/Windows Temp, Delivery Optimization cache, and Recycle Bin across drives.',
      'Step 3: Safely prunes CCMCache and SoftwareDistribution\\Download items older than 30 days (cycling wuauserv cleanly).',
      'Step 4: Disables hibernation (removing hiberfil.sys) and prints before/after free GB.',
    ],
    prerequisites: ['SYSTEM or Local Administrator context'],
    parameters: [
      { name: '-DaysToKeep', type: 'int', description: 'Retention days for CCMCache & WU cache (default: 30).' },
    ],
    tags: ['Disk Cleanup', 'SCCM', 'CCMCache', 'Patch Readiness'],
    code: `param([int]$DaysToKeep = 30)

$beforeGB = [math]::Round((Get-PSDrive -Name C).Free / 1GB, 2)
$cutoff   = (Get-Date).AddDays(-$DaysToKeep)

Remove-Item -Path "$env:TEMP\\*", "C:\\Windows\\Temp\\*" -Recurse -Force -ErrorAction SilentlyContinue

if (Test-Path "C:\\Windows\\CCMCache") {
    Get-ChildItem "C:\\Windows\\CCMCache" -Directory | Where-Object { $_.LastWriteTime -lt $cutoff } |
        Remove-Item -Recurse -Force -ErrorAction SilentlyContinue
}

$wuPath = "C:\\Windows\\SoftwareDistribution\\Download"
if (Test-Path $wuPath) {
    Stop-Service -Name wuauserv -Force -ErrorAction SilentlyContinue
    Get-ChildItem $wuPath -Recurse -Force | Where-Object { $_.LastWriteTime -lt $cutoff } |
        Remove-Item -Recurse -Force -ErrorAction SilentlyContinue
    Start-Service -Name wuauserv -ErrorAction SilentlyContinue
}

Remove-Item "C:\\ProgramData\\Microsoft\\Network\\Downloader\\*" -Recurse -Force -ErrorAction SilentlyContinue

Get-PSDrive -PSProvider FileSystem | ForEach-Object {
    $rb = "$($_.Root)\`$Recycle.Bin"
    if (Test-Path $rb) { Remove-Item "$rb\\*" -Recurse -Force -ErrorAction SilentlyContinue }
}

powercfg -h off
Start-Sleep -Seconds 3
$afterGB = [math]::Round((Get-PSDrive -Name C).Free / 1GB, 2)
Write-Output "Free space before: $beforeGB GB | After: $afterGB GB"`,
  },
  {
    id: 'endpoint-remote-registry-audit',
    fileName: 'Get-RemoteRegistrySoftwareAudit.ps1',
    title: 'Remote Registry Audit (Office Bitness & App Versions)',
    category: 'Endpoint & Intune',
    targetPlatform: 'Windows Endpoints (Remote Registry / RPC)',
    description:
      'Connects directly to remote machines over HKLM Remote Registry to read Microsoft Office bitness (32/64-bit) or any installed application’s Uninstall DisplayVersion.',
    resolves:
      'Delivers instant software/bitness verification across a list of hosts without waiting for SCCM inventory cycles or enabling WinRM.',
    explanation: [
      'Step 1: Imports hostnames from CSV and opens HKLM remotely via [Microsoft.Win32.RegistryKey]::OpenRemoteBaseKey.',
      'Step 2: Reads either Office\\16.0\\Outlook\\Bitness or a specified Uninstall GUID subkey’s DisplayVersion.',
      'Step 3: Catches offline/unreachable hosts gracefully and exports the compiled report to CSV.',
    ],
    prerequisites: ['Remote Registry service & RPC access', 'Local Admin rights on targets'],
    parameters: [
      { name: '-InputCsv', type: 'string', description: 'CSV with a "Name" column.' },
      { name: '-SubKeyPath', type: 'string', description: 'HKLM subkey path to inspect.' },
      { name: '-ValueName', type: 'string', description: 'Registry value name (e.g. Bitness or DisplayVersion).' },
    ],
    tags: ['Remote Registry', 'Office 365', 'Software Audit', 'CSV'],
    code: `param(
    [string]$InputCsv   = "C:\\Temp\\computers.csv",
    [string]$OutputCsv  = "C:\\Temp\\RemoteRegistryAudit.csv",
    [string]$SubKeyPath = "SOFTWARE\\Microsoft\\Office\\16.0\\Outlook",
    [string]$ValueName  = "Bitness"
)

$results = foreach ($comp in (Import-Csv -Path $InputCsv)) {
    try {
        $reg = [Microsoft.Win32.RegistryKey]::OpenRemoteBaseKey('LocalMachine', $comp.Name)
        $key = $reg.OpenSubKey($SubKeyPath)
        $val = if ($key) { $key.GetValue($ValueName) } else { "Key Not Found" }
        [PSCustomObject]@{ ComputerName = $comp.Name; Value = $val; Status = "Online" }
    } catch {
        [PSCustomObject]@{ ComputerName = $comp.Name; Value = "N/A"; Status = "Offline / Unreachable" }
    }
}

$results | Export-Csv -Path $OutputCsv -NoTypeInformation -Encoding UTF8
Write-Host "Audit saved to $OutputCsv"`,
  },
  {
    id: 'endpoint-win11-printing-fix',
    fileName: 'Fix-Win11RpcPrinting.ps1',
    title: 'Fix Windows 11 Network Printing Error (0x00000709)',
    category: 'Endpoint & Intune',
    targetPlatform: 'Windows 11 22H2+ Endpoints (Admin / SCCM)',
    description:
      'Configures Windows NT Printers RPC policies (RpcUseNamedPipeProtocol = 1 and RpcAuthentication = 0) to restore compatibility with legacy shared print servers.',
    resolves:
      'Eliminates Windows 11 "Operation could not be completed (error 0x00000709)" when connecting to enterprise Windows Print Servers.',
    explanation: [
      'Step 1: Checks for HKLM:\\Software\\Policies\\Microsoft\\Windows NT\\Printers\\RPC and creates it if absent.',
      'Step 2: Sets RpcUseNamedPipeProtocol = 1 (DWORD) to switch RPC transport back to Named Pipes.',
      'Step 3: Sets RpcAuthentication = 0 (DWORD) to resolve authentication negotiation failures.',
    ],
    prerequisites: ['Local Administrator / SYSTEM rights'],
    parameters: [],
    tags: ['Windows 11', 'Printing', '0x00000709', 'Registry Fix'],
    code: `$RegistryPath = 'HKLM:\\Software\\Policies\\Microsoft\\Windows NT\\Printers\\RPC'

if (-not (Test-Path $RegistryPath)) {
    New-Item -Path $RegistryPath -Force | Out-Null
}

New-ItemProperty -Path $RegistryPath -Name 'RpcUseNamedPipeProtocol' -Value 1 -PropertyType DWORD -Force | Out-Null
New-ItemProperty -Path $RegistryPath -Name 'RpcAuthentication'       -Value 0 -PropertyType DWORD -Force | Out-Null
Write-Host "Windows 11 RPC printing policy applied." -ForegroundColor Green`,
  },
  {
    id: 'endpoint-hw-summary-line',
    fileName: 'Get-EndpointQuickSummary.ps1',
    title: 'Single-Line Hardware, Disk Type, AD Dept & IP Summary',
    category: 'Endpoint & Intune',
    targetPlatform: 'Windows 10 / 11 Endpoints',
    description:
      'Collects current user, AD department, physical disk MediaType (SSD/NVMe) & capacity, RAM, Manufacturer, Model, Hostname, and IPv4 into a single concise audit string.',
    resolves:
      'Ideal for SCCM Run Scripts or quick inventory tickets needing hardware & user context in one output line.',
    explanation: [
      'Step 1: Queries Get-PhysicalDisk for MediaType & size and Win32_ComputerSystem for RAM, Manufacturer, and Model.',
      'Step 2: Resolves current Windows identity and looks up Department in Active Directory.',
      'Step 3: Resolves primary IPv4 address and formats all metrics into a clean single-line report.',
    ],
    prerequisites: ['ActiveDirectory module (optional for Department)', 'PowerShell 5.1+'],
    parameters: [],
    tags: ['Hardware Inventory', 'SSD/RAM', 'SCCM Run Script'],
    code: `$disk = Get-PhysicalDisk | Select-Object -First 1 MediaType, @{N="GB";E={[math]::Round($_.Size/1GB,2)}}
$cs   = Get-CimInstance Win32_ComputerSystem
$user = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name
$sam  = ($user -split '\\\\')[-1]
$dept = try { (Get-ADUser -Identity $sam -Properties Department -ErrorAction Stop).Department } catch { "N/A" }
$ip   = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike "169.*" -and $_.IPAddress -ne "127.0.0.1" } | Select-Object -First 1).IPAddress

"$user | Dept: $dept | Disk: $($disk.MediaType) $($disk.GB) GB | RAM: $([math]::Round($cs.TotalPhysicalMemory/1GB,2)) GB | $($cs.Manufacturer) $($cs.Model) | Host: $env:COMPUTERNAME | IP: $ip"`,
  },
  {
    id: 'endpoint-win10-esu',
    fileName: 'Enable-Windows10ESU.ps1',
    title: 'Activate Windows 10 Extended Security Updates (ESU)',
    category: 'Endpoint & Intune',
    targetPlatform: 'Windows 10 Enterprise / Pro (Admin)',
    description:
      'Installs a Windows 10 ESU MAK product key and activates the selected ESU year (Year 1, 2, or 3) using slmgr.vbs and Microsoft’s official ESU Activation GUIDs.',
    resolves:
      'Enables automated mass deployment of Extended Security Update licenses across legacy Windows 10 endpoints via SCCM or Intune.',
    explanation: [
      'Step 1: Maps ESU Year (1, 2, or 3) to its corresponding Microsoft ESU Activation GUID.',
      'Step 2: Installs the organization’s ESU MAK key silently via slmgr.vbs /ipk.',
      'Step 3: Triggers activation against the selected ESU Year GUID via slmgr.vbs /ato.',
    ],
    prerequisites: ['Valid Microsoft ESU MAK License Key', 'Local Administrator / SYSTEM rights'],
    parameters: [
      { name: '-EsuMakKey', type: 'string', description: 'Your organization’s 25-character ESU MAK key.' },
      { name: '-Year', type: '1 | 2 | 3', description: 'ESU coverage year to activate.' },
    ],
    tags: ['Windows 10', 'ESU', 'Licensing', 'slmgr'],
    code: `param(
    [Parameter(Mandatory)][string]$EsuMakKey = "XXXXX-XXXXX-XXXXX-XXXXX-XXXXX",
    [ValidateSet(1, 2, 3)][int]$Year = 1
)

$ActivationIDs = @{
    1 = "f520e45e-7413-4a34-a497-d2765967d094"
    2 = "1043add5-23b1-4afb-9a0f-64343c8f3f8d"
    3 = "83d49986-add3-41d7-ba33-87c7bfb5c0fb"
}

$actId = $ActivationIDs[$Year]
cscript.exe /b "$env:windir\\system32\\slmgr.vbs" /ipk $EsuMakKey
cscript.exe /b "$env:windir\\system32\\slmgr.vbs" /ato $actId`,
  },
  // ============================================================================
  // 5. NETWORKING, DHCP, DNS & PRINT
  // ============================================================================
  {
    id: 'net-branch-printer-by-ip',
    fileName: 'Set-BranchPrinterBySubnet.ps1',
    title: 'Auto-Map Default Branch Printer Based on Endpoint IPv4',
    category: 'Networking & Print',
    targetPlatform: 'Windows 10 / 11 Endpoints (Logon / GPO)',
    description:
      'Detects the endpoint’s active IPv4 address, converts IP bounds to 32-bit integers to match the local branch subnet, and installs the corresponding print server queue.',
    resolves:
      'Ensures roaming laptop users automatically receive their local branch printer when moving between offices.',
    explanation: [
      'Step 1: Converts dotted IPv4 strings to UInt32 values for accurate IP range boundary comparison.',
      'Step 2: Queries Get-NetIPAddress excluding APIPA (169.254.x.x) and Loopback interfaces.',
      'Step 3: Matches the active IP against configured branch ranges and maps the regional print queue via printui.dll.',
    ],
    prerequisites: ['PowerShell 5.1+', 'Network reachability to regional print servers'],
    parameters: [],
    tags: ['Printing', 'Subnet Detection', 'Roaming Users', 'GPO'],
    code: `function Test-IpInRange {
    param([string]$Ip, [string]$Start, [string]$End)
    $toInt = { param($addr) $b = ([System.Net.IPAddress]::Parse($addr)).GetAddressBytes(); [array]::Reverse($b); [BitConverter]::ToUInt32($b, 0) }
    $ipNum = & $toInt $Ip; return ($ipNum -ge (& $toInt $Start) -and $ipNum -le (& $toInt $End))
}

$localIP = (Get-NetIPAddress -AddressFamily IPv4 |
    Where-Object { $_.IPAddress -notlike "169.*" -and $_.InterfaceAlias -notlike "*Loopback*" } |
    Select-Object -ExpandProperty IPAddress -First 1)

$branches = @(
    @{ Name = "HQ-Building-A"; IPRangeStart = "10.10.1.1"; IPRangeEnd = "10.10.1.254"; PrintServer = "\\\\print01.corp.local\\HQ-LaserJet" },
    @{ Name = "Branch-North";  IPRangeStart = "10.20.1.1"; IPRangeEnd = "10.20.4.254"; PrintServer = "\\\\print02.corp.local\\North-MFP" },
    @{ Name = "Branch-South";  IPRangeStart = "10.30.1.1"; IPRangeEnd = "10.30.2.254"; PrintServer = "\\\\print03.corp.local\\South-MFP" }
)

$match = $branches | Where-Object { Test-IpInRange -Ip $localIP -Start $_.IPRangeStart -End $_.IPRangeEnd } | Select-Object -First 1
if ($match) {
    Write-Host "Branch: $($match.Name) -> Mapping $($match.PrintServer)"
    Start-Process -FilePath "rundll32.exe" -ArgumentList "printui.dll,PrintUIEntry /in /n \`"$($match.PrintServer)\`"" -NoNewWindow -Wait
} else {
    Write-Warning "No matching branch subnet for IP: $localIP"
}`,
  },
  {
    id: 'net-export-dhcp-reservations',
    fileName: 'Export-DhcpReservationsAllServers.ps1',
    title: 'Export All DHCP Scopes & Reservations Across Servers',
    category: 'Networking & Print',
    targetPlatform: 'Windows Server + RSAT DhcpServer Module',
    description:
      'Queries multiple enterprise DHCP servers, enumerates all IPv4 scopes, and exports every DHCP reservation (IP, MAC/ClientId, Name, Description, Type) into a unified CSV.',
    resolves:
      'Centralizes IPAM/DHCP reservation auditing across distributed branch and datacenter DHCP servers.',
    explanation: [
      'Step 1: Verifies the DhcpServer module is present (auto-installing RSAT DHCP Tools if missing).',
      'Step 2: Queries Get-DhcpServerv4Scope on each configured DHCP server.',
      'Step 3: Calls Get-DhcpServerv4Reservation for every ScopeId and consolidates all entries into a single CSV.',
    ],
    prerequisites: ['DhcpServer PowerShell module', 'DHCP Administrators / Read access'],
    parameters: [
      { name: '-DhcpServers', type: 'string[]', description: 'Array of DHCP server FQDNs.' },
      { name: '-OutputCsv', type: 'string', description: 'Output CSV file path.' },
    ],
    tags: ['DHCP', 'IPAM', 'Networking', 'CSV Export'],
    code: `param(
    [string[]]$DhcpServers = @("dhcp01.corp.local", "dhcp02.corp.local"),
    [string]$OutputCsv = "C:\\Temp\\All_DHCP_Reservations.csv"
)

if (-not (Get-Module -ListAvailable -Name DhcpServer)) {
    Add-WindowsCapability -Online -Name RSAT:DHCP.Server.Tools~~~~0.0.1.0
}
Import-Module DhcpServer -ErrorAction Stop

$AllReservations = foreach ($Server in $DhcpServers) {
    try { $Scopes = Get-DhcpServerv4Scope -ComputerName $Server -ErrorAction Stop }
    catch { Write-Warning "Could not query $Server"; continue }

    foreach ($Scope in $Scopes) {
        $Reservations = Get-DhcpServerv4Reservation -ComputerName $Server -ScopeId $Scope.ScopeId -ErrorAction SilentlyContinue
        foreach ($Res in $Reservations) {
            [PSCustomObject]@{
                Server      = $Server
                ScopeId     = $Scope.ScopeId
                IPAddress   = $Res.IPAddress
                ClientId    = $Res.ClientId
                Name        = $Res.Name
                Description = $Res.Description
                Type        = $Res.Type
            }
        }
    }
}

$AllReservations | Export-Csv -Path $OutputCsv -NoTypeInformation -Encoding UTF8
Write-Host "Export complete: $OutputCsv"`,
  },
  {
    id: 'net-batch-nslookup-audit',
    fileName: 'Invoke-BatchNslookupAudit.ps1',
    title: 'Bulk Reverse DNS (nslookup PTR) Verification Audit',
    category: 'Networking & Print',
    targetPlatform: 'Windows / PowerShell 5.1+',
    description:
      'Reads a CSV of device names and IPs, runs nslookup reverse PTR resolution on each IP, strips the domain suffix, and outputs OldName vs. PTR NewName.',
    resolves:
      'Identifies stale DHCP/DNS PTR records and hostname mismatches before pushing SCCM software or remote fixes.',
    explanation: [
      'Step 1: Imports Name and IPAddress columns from an input CSV.',
      'Step 2: Executes nslookup per IP and parses the "Name:" response line to extract the short hostname.',
      'Step 3: Flags missing PTR records cleanly and exports OldName, IPAddress, and NewName to CSV.',
    ],
    prerequisites: ['DNS reachability'],
    parameters: [
      { name: '-InputCsv', type: 'string', description: 'CSV with Name and IPAddress columns.' },
      { name: '-OutputCsv', type: 'string', description: 'Destination CSV path.' },
    ],
    tags: ['DNS', 'nslookup', 'PTR', 'Troubleshooting'],
    code: `param(
    [string]$InputCsv  = "C:\\Temp\\nslookup_input.csv",
    [string]$OutputCsv = "C:\\Temp\\nslookup_output.csv"
)

function Get-PtrShortName([string]$IPAddress) {
    try {
        $result = & nslookup $IPAddress 2>&1
        foreach ($line in $result) {
            if ($line -match "^Name:\\s+(.*)") {
                return ($matches[1].Trim() -replace "\\..*$", "")
            }
        }
        return "No PTR record found"
    } catch { return "Exception: $_" }
}

$results = foreach ($device in (Import-Csv -Path $InputCsv)) {
    [PSCustomObject]@{
        OldName   = $device.Name
        IPAddress = $device.IPAddress
        PtrName   = Get-PtrShortName -IPAddress $device.IPAddress
    }
}

$results | Export-Csv -Path $OutputCsv -NoTypeInformation -Encoding UTF8
Write-Host "DNS audit saved to $OutputCsv"`,
  },
  {
    id: 'net-subnet-branch-locator',
    fileName: 'Get-SubnetLocationLookup.ps1',
    title: 'IPv4 Subnet-to-Site Location Mapper (CSV & Interactive)',
    category: 'Networking & Print',
    targetPlatform: 'Windows / PowerShell 5.1+',
    description:
      'Maps IPv4 addresses or a CSV of devices (Hostname + IP) to physical office/branch sites using big-endian 32-bit IP range arithmetic.',
    resolves:
      'Helps infrastructure and desktop support teams pinpoint the physical location of endpoints during outages or hardware refresh projects.',
    explanation: [
      'Step 1: Defines a subnet-to-location lookup table using start-end IPv4 ranges.',
      'Step 2: Converts IPv4 addresses to UInt32 in network byte order for fast, exact range matching.',
      'Step 3: Supports both single-IP interactive lookup and batch CSV enrichment.',
    ],
    prerequisites: ['PowerShell 5.1+'],
    parameters: [
      { name: '-IPAddress', type: 'string', description: 'IPv4 address to resolve to a site.' },
    ],
    tags: ['Subnet', 'IPAM', 'Location Lookup', 'Networking'],
    code: `param([string]$IPAddress = "10.10.1.45")

$SiteRanges = @(
    @{ Site = "HQ-Core";      Start = "10.10.1.1"; End = "10.10.10.254" },
    @{ Site = "Branch-East";  Start = "10.20.1.1"; End = "10.20.5.254"  },
    @{ Site = "Branch-West";  Start = "10.30.1.1"; End = "10.30.5.254"  }
)

function ConvertTo-IPInt([string]$Ip) {
    $bytes = ([System.Net.IPAddress]::Parse($Ip)).GetAddressBytes()
    [array]::Reverse($bytes)
    return [BitConverter]::ToUInt32($bytes, 0)
}

$target = ConvertTo-IPInt $IPAddress
$matched = $SiteRanges | Where-Object {
    $target -ge (ConvertTo-IPInt $_.Start) -and $target -le (ConvertTo-IPInt $_.End)
} | Select-Object -First 1

if ($matched) { Write-Host "$IPAddress -> $($matched.Site)" -ForegroundColor Green }
else { Write-Host "$IPAddress -> Unknown Site" -ForegroundColor Yellow }`,
  },
  {
    id: 'net-shared-folder-shortcuts',
    fileName: 'New-AccessibleShareShortcuts.ps1',
    title: 'Test Shared Folder ACLs & Auto-Create Desktop Shortcuts',
    category: 'Networking & Print',
    targetPlatform: 'Windows 10 / 11 Endpoints (User Logon)',
    description:
      'Enumerates subfolders on a file server share, tests the current user’s NTFS Allow ACLs on each folder, and creates Desktop shortcuts only for folders the user can access.',
    resolves:
      'Eliminates helpdesk tickets from users confused by shared-drive trees by surfacing only their authorized departmental folders on the Desktop.',
    explanation: [
      'Step 1: Captures the current Windows identity and lists top-level directories in the target UNC share.',
      'Step 2: Checks directory reachability and inspects Get-Acl Allow rules for the user.',
      'Step 3: Generates .lnk shortcuts on the user’s Desktop solely for authorized folders.',
    ],
    prerequisites: ['File share reachability'],
    parameters: [
      { name: '-SharedFolderPath', type: 'string', description: 'Root UNC path to scan.' },
    ],
    tags: ['NTFS ACL', 'File Share', 'Desktop Shortcuts', 'User Experience'],
    code: `param([string]$SharedFolderPath = "\\\\fileserver.corp.local\\DepartmentShares")

$currentUser = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name
$desktopPath = [System.Environment]::GetFolderPath('Desktop')
$wsh = New-Object -ComObject WScript.Shell

foreach ($dir in (Get-ChildItem -Path $SharedFolderPath -Directory -ErrorAction SilentlyContinue)) {
    try {
        $acl = Get-Acl -Path $dir.FullName -ErrorAction Stop
        $allowed = $acl.Access | Where-Object { $_.IdentityReference -eq $currentUser -and $_.AccessControlType -eq 'Allow' }
        if ($allowed) {
            $sc = $wsh.CreateShortcut((Join-Path $desktopPath "$($dir.Name).lnk"))
            $sc.TargetPath = $dir.FullName
            $sc.IconLocation = "explorer.exe"
            $sc.Save()
            Write-Host "Shortcut created: $($dir.Name)" -ForegroundColor Green
        }
    } catch {}
}`,
  },
];
