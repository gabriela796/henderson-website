$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$issues = New-Object System.Collections.Generic.List[string]

function Get-RelativeName($file) {
  return $file.FullName.Substring($root.Length + 1).Replace('\', '/')
}

function Add-Issue($relativeName, $lineNumber, $line) {
  $issues.Add("${relativeName}:${lineNumber} still contains a public blog URL: $($line.Trim())")
}

function Test-Line($relativeName, $lineNumber, $line) {
  $patterns = @(
    '\b(?:href|content)\s*=\s*["''][^"'']*(?:blogs\.html|blogs/|/blogs\b)[^"'']*["'']',
    '<loc>[^<]*(?:blogs\.html|blogs/|/blogs\b)[^<]*</loc>',
    '"(?:url|@id)"\s*:\s*"[^"]*(?:blogs\.html|blogs/|/blogs\b)[^"]*"',
    '\bhref\s*:\s*["''`][^"''`]*(?:blogs\.html|blogs/|/blogs\b)[^"''`]*["''`]'
  )

  foreach ($pattern in $patterns) {
    if ($line -match $pattern) {
      Add-Issue $relativeName $lineNumber $line
      return
    }
  }
}

$files = Get-ChildItem -Path $root -Include *.html,*.js,*.xml -File -Recurse
foreach ($file in $files) {
  $relativeName = Get-RelativeName $file
  $lines = Get-Content -LiteralPath $file.FullName
  for ($i = 0; $i -lt $lines.Count; $i++) {
    Test-Line $relativeName ($i + 1) $lines[$i]
  }
}

$redirectsPath = Join-Path $root '_redirects'
if (-not (Test-Path -LiteralPath $redirectsPath)) {
  $issues.Add('Missing Netlify _redirects file for /sred-resources rewrites.')
} else {
  $redirects = Get-Content -LiteralPath $redirectsPath -Raw
  $requiredRedirects = @(
    @{ Pattern = '(?m)^/sred-resources\s+/blogs\.html\s+200\s*$'; Description = 'Rewrite /sred-resources to /blogs.html' },
    @{ Pattern = '(?m)^/sred-resources/\s+/blogs\.html\s+200\s*$'; Description = 'Rewrite /sred-resources/ to /blogs.html' },
    @{ Pattern = '(?m)^/sred-resources/sred-guide/\s+/blogs/sred-guide/index\.html\s+200\s*$'; Description = 'Rewrite SR&ED guide topic URL' },
    @{ Pattern = '(?m)^/sred-resources/:slug\s+/blogs/:slug\.html\s+200\s*$'; Description = 'Rewrite article URLs to existing blog article files' }
  )

  foreach ($required in $requiredRedirects) {
    if ($redirects -notmatch $required.Pattern) {
      $issues.Add("Missing redirect rule: $($required.Description).")
    }
  }
}

if ($issues.Count -gt 0) {
  $issues | ForEach-Object { Write-Error $_ }
  exit 1
}

Write-Output "Public page URLs use /sred-resources instead of blogs."
