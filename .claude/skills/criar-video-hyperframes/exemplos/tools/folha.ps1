param([string]$at,[string]$out)
# Gera frames e junta-os numa só imagem.
$r = npx --yes hyperframes@0.10.82 snapshot --at $at 2>&1 | Out-String
$d = ([regex]::Match($r,'saved to (.+)')).Groups[1].Value.Trim()
$l = Get-ChildItem $d -Filter 'frame-*.png' | Sort-Object Name; $n = @($at -split ',').Count; $l = $l | Select-Object -First $n
$i=0; $tmp = New-Item -ItemType Directory -Force (Join-Path $env:TEMP "folha-$([guid]::NewGuid())"); $l | ForEach-Object { Copy-Item $_.FullName (Join-Path $tmp ("{0:d3}.png" -f $i)); $i++ }
$c = [Math]::Min(5,$n); $rows=[Math]::Ceiling($n/$c)
ffmpeg -v error -y -i "$tmp\%03d.png" -vf "scale=400:-1,tile=${c}x${rows}:padding=8" -frames:v 1 $out
$out
