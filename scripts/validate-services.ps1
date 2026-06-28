$ErrorActionPreference = "Stop"

$requiredFiles = @(
  "index.html",
  "services.html",
  "build-integrate-and-modernize-the-systems-your-business-depends-on.html",
  "launch-scale-and-optimize-your-international-online-business.html",
  "scientific-research-and-experimental-development-tax-credits.html",
  "government-grants-and-funding-programs.html"
)

$checks = @(
  @{ File = "index.html"; Pattern = 'href="services.html"' ; Description = "Home links to Services" },
  @{ File = "index.html"; Pattern = 'href="build-integrate-and-modernize-the-systems-your-business-depends-on.html"' ; Description = "Home links to software service page" },
  @{ File = "index.html"; Pattern = 'href="launch-scale-and-optimize-your-international-online-business.html"' ; Description = "Home links to e-commerce service page" },
  @{ File = "services.html"; Pattern = 'href="build-integrate-and-modernize-the-systems-your-business-depends-on.html"' ; Description = "Services links to software service page" },
  @{ File = "services.html"; Pattern = 'href="launch-scale-and-optimize-your-international-online-business.html"' ; Description = "Services links to e-commerce service page" },
  @{ File = "build-integrate-and-modernize-the-systems-your-business-depends-on.html"; Pattern = 'href="services.html"' ; Description = "Software page links to Services" },
  @{ File = "launch-scale-and-optimize-your-international-online-business.html"; Pattern = 'href="services.html"' ; Description = "E-commerce page links to Services" }
)

$failures = New-Object System.Collections.Generic.List[string]

foreach ($file in $requiredFiles) {
  if (-not (Test-Path $file)) {
    $failures.Add("Missing required file: $file")
  }
}

foreach ($check in $checks) {
  if (-not (Test-Path $check.File)) {
    $failures.Add("Cannot inspect missing file: $($check.File)")
    continue
  }

  $content = Get-Content $check.File -Raw
  if ($content -notmatch $check.Pattern) {
    $failures.Add("Missing link check: $($check.Description)")
  }
}

if ($failures.Count -gt 0) {
  $failures | ForEach-Object { Write-Error $_ }
  exit 1
}

Write-Host "All service pages and key links are present."
