$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$htmlFiles = Get-ChildItem -Path $root -Filter *.html -File
$issues = New-Object System.Collections.Generic.List[string]

foreach ($file in $htmlFiles) {
  $content = Get-Content -Path $file.FullName -Raw

  if ($content -notmatch '(?i)<link\s+rel="canonical"\s+href="https://hendersonassociates\.ca/[^"]*"\s*/?>') {
    $issues.Add("Missing canonical tag in $($file.Name)")
  }

  foreach ($target in @('/favicon.ico', '/favicon.svg', 'images/logos/henderson-logo.png')) {
    if ($content -match [regex]::Escape($target)) {
      $resolved = if ($target.StartsWith('/')) {
        Join-Path $root $target.TrimStart('/')
      } else {
        Join-Path $file.DirectoryName $target
      }

      if (-not (Test-Path -LiteralPath $resolved)) {
        $issues.Add("Missing referenced asset '$target' from $($file.Name)")
      }
    }
  }
}

foreach ($requiredRootFile in @('robots.txt', 'sitemap.xml')) {
  $resolved = Join-Path $root $requiredRootFile
  if (-not (Test-Path -LiteralPath $resolved)) {
    $issues.Add("Missing required root file '$requiredRootFile'")
  }
}

if ($issues.Count -gt 0) {
  $issues | ForEach-Object { Write-Error $_ }
  exit 1
}

Write-Output "SEO basics check passed for $($htmlFiles.Count) HTML files."
