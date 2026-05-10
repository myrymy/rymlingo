$port = 3000
$prefix = "http://localhost:$port/"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
$listener.Start()
Write-Host "RymLingo running at $prefix"
Write-Host "Press Ctrl+C to stop"

while ($listener.IsListening) {
  $context = $listener.GetContext()
  $request = $context.Request
  $response = $context.Response

  $path = $request.Url.AbsolutePath.TrimStart('/')
  if ([string]::IsNullOrEmpty($path)) { $path = "index.html" }

  $filePath = Join-Path $PSScriptRoot $path
  if (Test-Path $filePath -PathType Leaf) {
    $content = [System.IO.File]::ReadAllBytes($filePath)
    $response.ContentType = switch ([System.IO.Path]::GetExtension($filePath)) {
      '.html' { 'text/html; charset=utf-8' }
      '.css'  { 'text/css; charset=utf-8' }
      '.js'   { 'application/javascript; charset=utf-8' }
      '.json' { 'application/json; charset=utf-8' }
      '.png'  { 'image/png' }
      '.svg'  { 'image/svg+xml' }
      '.ico'  { 'image/x-icon' }
      default { 'application/octet-stream' }
    }
    $response.ContentLength64 = $content.Length
    $response.OutputStream.Write($content, 0, $content.Length)
  } else {
    $response.StatusCode = 404
    $data = [System.Text.Encoding]::UTF8.GetBytes("404 - Not Found")
    $response.ContentLength64 = $data.Length
    $response.OutputStream.Write($data, 0, $data.Length)
  }
  $response.OutputStream.Close()
}

$listener.Stop()
