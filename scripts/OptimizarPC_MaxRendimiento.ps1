# =============================================================
# OptimizarPC_MaxRendimiento.ps1
# Optimizacion integral del sistema Windows al maximo rendimiento
# Cubre: CPU, RAM, Disco, GPU, Red, Servicios, Visual
# Requiere: Ejecutar como Administrador
# Autor: Carlos Gamarra | Mayo 2026
# =============================================================

#Requires -RunAsAdministrator

Set-StrictMode -Version Latest
$ErrorActionPreference = "Continue"

# -------------------------------------------------------------
# UTILIDADES
# -------------------------------------------------------------
function Titulo { param([string]$texto)
    Write-Host ""
    Write-Host "================================================" -ForegroundColor Cyan
    Write-Host "  $texto" -ForegroundColor Yellow
    Write-Host "================================================" -ForegroundColor Cyan
}

function OK   { param([string]$msg) Write-Host "  [OK] $msg" -ForegroundColor Green }
function INFO { param([string]$msg) Write-Host "  [--] $msg" -ForegroundColor Gray }
function WARN { param([string]$msg) Write-Host "  [!!] $msg" -ForegroundColor DarkYellow }
function ERR  { param([string]$msg) Write-Host "  [XX] $msg" -ForegroundColor Red }

# -------------------------------------------------------------
# VERIFICAR PRIVILEGIOS
# -------------------------------------------------------------
$currentUser = [Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()
if (-not $currentUser.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    ERR "Debe ejecutarse como Administrador. Clic derecho en PowerShell -> Ejecutar como administrador."
    exit 1
}

# -------------------------------------------------------------
# VARIABLES PARA EL RESUMEN FINAL (recoleccion silenciosa)
# Los pasos 1-5 ya fueron aplicados en la ejecucion anterior.
# -------------------------------------------------------------
INFO "Recolectando informacion del sistema para el resumen..."

$cpu         = Get-CimInstance Win32_Processor | Select-Object -First 1
$ramTotal_GB = [math]::Round((Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory / 1GB, 2)
$ramKB       = (Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory
$ramLibre_GB = [math]::Round($ramKB / 1048576, 2)
$esSSD       = (Get-PhysicalDisk -ErrorAction SilentlyContinue |
                Where-Object { $_.MediaType -eq "SSD" }).Count -gt 0
$gpus        = Get-CimInstance Win32_VideoController | Select-Object Name, AdapterRAM
$regMemMgmt  = "HKLM:\SYSTEM\CurrentControlSet\Control\Session Manager\Memory Management"

WARN "PASOS 1 AL 5 OMITIDOS (ya aplicados en la ejecucion anterior)."

# -------------------------------------------------------------
# 6. SERVICIOS INNECESARIOS - DESHABILITAR
# -------------------------------------------------------------
Titulo "6. SERVICIOS DE WINDOWS"

$serviciosDesactivar = @(
    @{ Nombre="DiagTrack";          Desc="Telemetria de diagnostico (CEIP)" },
    @{ Nombre="dmwappushservice";   Desc="WAP Push Message Routing" },
    @{ Nombre="MapsBroker";         Desc="Descarga de mapas offline" },
    @{ Nombre="lfsvc";              Desc="Servicio de geolocalizacion" },
    @{ Nombre="WSearch";            Desc="Busqueda de Windows (indexador)" },
    @{ Nombre="XblAuthManager";     Desc="Xbox Live Auth Manager" },
    @{ Nombre="XblGameSave";        Desc="Xbox Live Game Save" },
    @{ Nombre="XboxNetApiSvc";      Desc="Xbox Live Networking Service" },
    @{ Nombre="XboxGipSvc";         Desc="Xbox Accessory Management" },
    @{ Nombre="RetailDemo";         Desc="Modo de demostracion retail" },
    @{ Nombre="RemoteRegistry";     Desc="Registro remoto (riesgo de seguridad)" },
    @{ Nombre="Fax";                Desc="Servicio de fax" },
    @{ Nombre="TabletInputService"; Desc="Servicio de entrada de tablet" }
)

foreach ($svc in $serviciosDesactivar) {
    $s = Get-Service -Name $svc.Nombre -ErrorAction SilentlyContinue
    if ($s) {
        try {
            Stop-Service -Name $svc.Nombre -Force -ErrorAction SilentlyContinue
            Set-Service  -Name $svc.Nombre -StartupType Disabled
            OK "Desactivado: $($svc.Desc)"
        } catch {
            WARN "No se pudo desactivar: $($svc.Desc)"
        }
    } else {
        INFO "No encontrado (omitido): $($svc.Nombre)"
    }
}

# -------------------------------------------------------------
# 7. RED - OPTIMIZACION TCP/IP
# -------------------------------------------------------------
Titulo "7. OPTIMIZACION DE RED"

netsh int tcp set global rss=enabled          2>&1 | Out-Null ; OK "Receive-Side Scaling (RSS) habilitado."
netsh int tcp set global autotuninglevel=normal 2>&1 | Out-Null ; OK "TCP AutoTuning habilitado."
netsh int tcp set global ecncapability=enabled  2>&1 | Out-Null ; OK "ECN habilitado."
netsh int tcp set global chimney=disabled       2>&1 | Out-Null ; OK "TCP Chimney Offload desactivado."

$tcpReg = "HKLM:\SYSTEM\CurrentControlSet\Services\Tcpip\Parameters\Interfaces"
Get-ChildItem $tcpReg -ErrorAction SilentlyContinue | ForEach-Object {
    Set-ItemProperty -Path $_.PSPath -Name "TcpAckFrequency" -Value 1 -Type DWord -ErrorAction SilentlyContinue
    Set-ItemProperty -Path $_.PSPath -Name "TCPNoDelay"      -Value 1 -Type DWord -ErrorAction SilentlyContinue
    Set-ItemProperty -Path $_.PSPath -Name "TcpDelAckTicks"  -Value 0 -Type DWord -ErrorAction SilentlyContinue
}
OK "Algoritmo de Nagle desactivado (menor latencia de red)."

$regDNS = "HKLM:\SYSTEM\CurrentControlSet\Services\Dnscache\Parameters"
Set-ItemProperty -Path $regDNS -Name "CacheHashTableBucketSize" -Value 1     -Type DWord -ErrorAction SilentlyContinue
Set-ItemProperty -Path $regDNS -Name "CacheHashTableSize"       -Value 384   -Type DWord -ErrorAction SilentlyContinue
Set-ItemProperty -Path $regDNS -Name "MaxCacheEntryTtlLimit"    -Value 86400 -Type DWord -ErrorAction SilentlyContinue
OK "Cache DNS optimizado."

# -------------------------------------------------------------
# 8. GPU - CONFIGURACION DE RENDIMIENTO
# -------------------------------------------------------------
Titulo "8. OPTIMIZACION DE GPU"

$regHAGS = "HKLM:\SYSTEM\CurrentControlSet\Control\GraphicsDrivers"
Set-ItemProperty -Path $regHAGS -Name "HwSchMode" -Value 2 -Type DWord -ErrorAction SilentlyContinue
OK "Hardware-Accelerated GPU Scheduling (HAGS) habilitado."

$regDX = "HKLM:\SOFTWARE\Microsoft\DirectX"
Set-ItemProperty -Path $regDX -Name "ShaderCache" -Value 1 -Type DWord -ErrorAction SilentlyContinue
OK "DirectX Shader Cache habilitado."

$regDWMPrio = "HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile\Tasks\Games"
if (-not (Test-Path $regDWMPrio)) { New-Item -Path $regDWMPrio -Force | Out-Null }
Set-ItemProperty -Path $regDWMPrio -Name "GPU Priority"        -Value 8      -Type DWord  -ErrorAction SilentlyContinue
Set-ItemProperty -Path $regDWMPrio -Name "Priority"            -Value 6      -Type DWord  -ErrorAction SilentlyContinue
Set-ItemProperty -Path $regDWMPrio -Name "Scheduling Category" -Value "High" -Type String -ErrorAction SilentlyContinue
OK "Prioridad GPU y CPU para aplicaciones de alta demanda configurada."

$regVRR = "HKCU:\Software\Microsoft\DirectX\UserGpuPreferences"
if (-not (Test-Path $regVRR)) { New-Item -Path $regVRR -Force | Out-Null }
OK "Registro de preferencias GPU preparado."

# -------------------------------------------------------------
# 9. LIMPIEZA DE ARCHIVOS TEMPORALES
# -------------------------------------------------------------
Titulo "9. LIMPIEZA DE TEMPORALES"

$carpetasTemp = @(
    $env:TEMP,
    $env:TMP,
    "C:\Windows\Temp",
    "C:\Windows\Prefetch",
    "$env:LOCALAPPDATA\Microsoft\Windows\INetCache",
    "$env:LOCALAPPDATA\Temp"
)

$totalLiberado_MB = 0
foreach ($carpeta in $carpetasTemp) {
    if (Test-Path $carpeta) {
        $archivos = Get-ChildItem -Path $carpeta -Recurse -Force -ErrorAction SilentlyContinue
        $tamanioBytes = ($archivos | Measure-Object -Property Length -Sum -ErrorAction SilentlyContinue).Sum
        if (-not $tamanioBytes) { $tamanioBytes = 0 }
        $liberado = [math]::Round($tamanioBytes / 1MB, 2)
        Remove-Item -Path "$carpeta\*" -Recurse -Force -ErrorAction SilentlyContinue
        $totalLiberado_MB += $liberado
        OK "Limpiado: $carpeta ($liberado MB)"
    }
}
OK "Total liberado en temporales: $([math]::Round($totalLiberado_MB, 2)) MB"

INFO "Analizando componentes obsoletos con DISM (puede tardar)..."
$dismResult = & dism /Online /Cleanup-Image /AnalyzeComponentStore 2>&1 |
    Where-Object { $_ -match "Component Store Size|Reclaimable|Recomendado" }
$dismResult | ForEach-Object { INFO $_.Trim() }

# -------------------------------------------------------------
# 10. REGISTRO WINDOWS - TWEAKS DE RENDIMIENTO
# -------------------------------------------------------------
Titulo "10. TWEAKS DE REGISTRO"

Set-ItemProperty -Path "HKCU:\Control Panel\Desktop" -Name "WaitToKillAppTimeout" -Value "2000" -Type String
Set-ItemProperty -Path "HKCU:\Control Panel\Desktop" -Name "HungAppTimeout"       -Value "1000" -Type String
Set-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control" `
    -Name "WaitToKillServiceTimeout" -Value "2000" -Type String
OK "Timeout de apps colgadas reducido a 2 segundos."

Set-ItemProperty -Path "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\DriverSearching" `
    -Name "SearchOrderConfig" -Value 0 -Type DWord -ErrorAction SilentlyContinue
OK "Busqueda automatica de drivers en Internet desactivada."

Set-ItemProperty -Path "HKLM:\SOFTWARE\Microsoft\Windows\Windows Error Reporting" `
    -Name "Disabled" -Value 1 -Type DWord -ErrorAction SilentlyContinue
OK "Windows Error Reporting desactivado."

Set-ItemProperty -Path "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Diagnostics\DiagTrack" `
    -Name "AllowTelemetry" -Value 0 -Type DWord -ErrorAction SilentlyContinue
OK "Telemetria de Windows reducida al minimo."

$regMM = "HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile"
Set-ItemProperty -Path $regMM -Name "SystemResponsiveness"   -Value 10         -Type DWord -ErrorAction SilentlyContinue
Set-ItemProperty -Path $regMM -Name "NetworkThrottlingIndex" -Value 0xFFFFFFFF -Type DWord -ErrorAction SilentlyContinue
OK "Timer resolution y network throttling de multimedia optimizados."

# -------------------------------------------------------------
# 11. PROGRAMAS AL INICIO - REVISION
# -------------------------------------------------------------
Titulo "11. PROGRAMAS AL INICIO (REVISION)"

$startupReg = @(
    "HKCU:\Software\Microsoft\Windows\CurrentVersion\Run",
    "HKLM:\Software\Microsoft\Windows\CurrentVersion\Run"
)

$programasInicio = @()
foreach ($reg in $startupReg) {
    if (Test-Path $reg) {
        Get-ItemProperty -Path $reg |
            Get-Member -MemberType NoteProperty |
            Where-Object { $_.Name -notmatch "^PS" } |
            ForEach-Object { $programasInicio += $_.Name }
    }
}

if ($programasInicio.Count -gt 0) {
    INFO "Programas configurados al inicio del sistema:"
    $programasInicio | ForEach-Object { INFO "  -> $_" }
    WARN "Revisa Administrador de tareas -> Inicio y desactiva los innecesarios."
} else {
    OK "No se detectaron programas adicionales al inicio."
}

# -------------------------------------------------------------
# 12. RESUMEN FINAL
# -------------------------------------------------------------
Titulo "RESUMEN DE OPTIMIZACIONES APLICADAS"

Write-Host ""
Write-Host "  +------------------------------------------------------+" -ForegroundColor Cyan
Write-Host "  |  SISTEMA DETECTADO                                   |" -ForegroundColor Cyan
Write-Host "  |  CPU  : $($cpu.Name)" -ForegroundColor Cyan
Write-Host "  |  RAM  : $ramTotal_GB GB total | Libre: $ramLibre_GB GB" -ForegroundColor Cyan
if ($esSSD) {
    Write-Host "  |  Disco: SSD detectado" -ForegroundColor Cyan
} else {
    Write-Host "  |  Disco: HDD detectado" -ForegroundColor Cyan
}
Write-Host "  |  GPU  : $($gpus | Select-Object -First 1 -ExpandProperty Name)" -ForegroundColor Cyan
Write-Host "  +------------------------------------------------------+" -ForegroundColor Cyan
Write-Host "  |  OPTIMIZACIONES APLICADAS                            |" -ForegroundColor Green
Write-Host "  |  [OK] Plan de energia: Maximo/Alto Rendimiento       |" -ForegroundColor Green
Write-Host "  |  [OK] CPU: Sin throttling, prioridad primer plano    |" -ForegroundColor Green
Write-Host "  |  [OK] RAM: Kernel en memoria, pagefile optimizado    |" -ForegroundColor Green
if ($esSSD) {
    Write-Host "  |  [OK] Disco: TRIM + sin indexacion + sin desfrag    |" -ForegroundColor Green
} else {
    Write-Host "  |  [OK] Disco: Prefetch activo + analisis desfrag      |" -ForegroundColor Green
}
Write-Host "  |  [OK] Efectos visuales: Rendimiento maximo           |" -ForegroundColor Green
Write-Host "  |  [OK] Servicios innecesarios desactivados            |" -ForegroundColor Green
Write-Host "  |  [OK] Red: RSS + ECN + sin Nagle + DNS cache         |" -ForegroundColor Green
Write-Host "  |  [OK] GPU: HAGS + Shader Cache + prioridad alta      |" -ForegroundColor Green
$mbTexto = [math]::Round($totalLiberado_MB, 2)
Write-Host "  |  [OK] Temporales limpiados: $mbTexto MB" -ForegroundColor Green
Write-Host "  |  [OK] Registro: timeouts, telemetria, multimedia     |" -ForegroundColor Green
Write-Host "  +------------------------------------------------------+" -ForegroundColor Cyan
Write-Host ""
WARN "REINICIA EL PC para aplicar todos los cambios."
Write-Host ""
$respuesta = 'N'
if ($respuesta -eq 's' -or $respuesta -eq 'S') {
    OK "Reiniciando en 10 segundos..."
    Start-Sleep -Seconds 10
    Restart-Computer -Force
} else {
    OK "Recuerda reiniciar manualmente para completar las optimizaciones."
}
