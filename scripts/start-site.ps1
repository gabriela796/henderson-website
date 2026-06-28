param(
    [int]$Port = 8000,
    [switch]$NoServe
)

$enableLanguageSwitch = $false
if ($env:HCSA_ENABLE_LANGUAGE_SWITCH) {
    $normalized = $env:HCSA_ENABLE_LANGUAGE_SWITCH.Trim().ToLowerInvariant()
    $enableLanguageSwitch = $normalized -in @('1', 'true', 'yes', 'on')
}

$configPath = Join-Path $PSScriptRoot '..\\js\\site-config.js'
$configContent = @"
window.HCSA_CONFIG = Object.assign(
  {
    enableLanguageToggle: $($enableLanguageSwitch.ToString().ToLowerInvariant()),
    defaultLanguage: 'en'
  },
  window.HCSA_CONFIG || {}
);
"@

Set-Content -Path $configPath -Value $configContent -Encoding UTF8

Write-Host "Language toggle enabled: $enableLanguageSwitch"
if ($NoServe) {
    Write-Host "Config written to $configPath"
    exit 0
}

Write-Host "Serving site at http://localhost:$Port"
python -m http.server $Port
