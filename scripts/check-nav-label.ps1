$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$expected = 'SR&ED Knowledge'
$issues = New-Object System.Collections.Generic.List[string]
$options = [System.Text.RegularExpressions.RegexOptions]::IgnoreCase -bor
  [System.Text.RegularExpressions.RegexOptions]::Singleline

function Get-RelativeName($file) {
  return $file.FullName.Substring($root.Length + 1).Replace('\', '/')
}

function ConvertTo-PlainText($html) {
  $withoutTags = [regex]::Replace($html, '<[^>]+>', ' ')
  $decoded = [System.Net.WebUtility]::HtmlDecode($withoutTags)
  return [regex]::Replace($decoded, '\s+', ' ').Trim()
}

$dataI18nBlogLinks = [regex]::new('<a\b(?=[^>]*\bdata-i18n\s*=\s*["'']nav\.blogs["''])([^>]*)>(.*?)</a>', $options)
$navBlocks = [regex]::new('<nav\b[^>]*>(.*?)</nav>', $options)
$navBlogLinks = [regex]::new('<a\b(?=[^>]*\bhref\s*=\s*["''](?:[^"'']*blogs\.html|/sred-resources/?)[^"'']*["''])([^>]*)>(.*?)</a>', $options)

$htmlFiles = Get-ChildItem -Path $root -Filter *.html -File -Recurse
foreach ($file in $htmlFiles) {
  $relativeName = Get-RelativeName $file
  $content = Get-Content -LiteralPath $file.FullName -Raw

  foreach ($match in $dataI18nBlogLinks.Matches($content)) {
    $label = ConvertTo-PlainText $match.Groups[2].Value
    if ($label -ne $expected) {
      $issues.Add("$relativeName has nav.blogs label '$label' instead of '$expected'.")
    }
  }

  foreach ($nav in $navBlocks.Matches($content)) {
    foreach ($match in $navBlogLinks.Matches($nav.Groups[1].Value)) {
      $label = ConvertTo-PlainText $match.Groups[2].Value
      if ($label -ne $expected) {
        $issues.Add("$relativeName has menu blog link label '$label' instead of '$expected'.")
      }
    }
  }
}

$i18nPath = Join-Path $root 'js/i18n.js'
if (Test-Path -LiteralPath $i18nPath) {
  $i18n = Get-Content -LiteralPath $i18nPath -Raw
  if ($i18n -notmatch "'nav\.blogs'\s*:\s*'SR&ED Knowledge'") {
    $issues.Add("js/i18n.js is missing the English nav.blogs label '$expected'.")
  }
  if ($i18n -match "'nav\.blogs'\s*:\s*'Blogs'") {
    $issues.Add("js/i18n.js still maps nav.blogs to 'Blogs'.")
  }
  if ($i18n -match "'footer\.blogs'\s*:\s*'Blogs'") {
    $issues.Add("js/i18n.js still maps footer.blogs to 'Blogs'.")
  }
}

if ($issues.Count -gt 0) {
  $issues | ForEach-Object { Write-Error $_ }
  exit 1
}

Write-Output "Navigation blog labels use '$expected' across $($htmlFiles.Count) HTML files."
