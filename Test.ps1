$ErrorActionPreference = 'Stop'
$api = 'http://127.0.0.1:4200/api'
$report = Invoke-RestMethod "$api/weather?city=Delhi"
if ($report.days.Count -ne 5) { throw 'Expected five days' }
$report | Select-Object location, temperature, cached
$city = 'Test-' + [guid]::NewGuid().ToString()
$body = @{city=$city} | ConvertTo-Json
$item = Invoke-RestMethod "$api/favourites" -Method Post -Body $body -ContentType application/json
try {
  $null = Invoke-RestMethod "$api/favourites/$($item.id)" -Method Put -Body '{"label":"Test label"}' -ContentType application/json
  $all = Invoke-RestMethod "$api/favourites"
  if (-not ($all | Where-Object { $_.id -eq $item.id -and $_.label -eq 'Test label' })) { throw 'Rename failed' }
} finally {
  Invoke-RestMethod "$api/favourites/$($item.id)" -Method Delete
}
Write-Host 'Weather and favourite CRUD checks passed.'
