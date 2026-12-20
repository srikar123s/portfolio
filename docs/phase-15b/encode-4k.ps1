param(
  [string]$Encoder = (Get-ChildItem .tmp-phase15a/tools -Recurse -Filter 'ffmpeg*.exe' | Select-Object -First 1).FullName
)
$ErrorActionPreference = 'Stop'
$staging = '.tmp-phase15b/4k-media'
New-Item -ItemType Directory -Force -Path $staging | Out-Null
$clips = @(
  @{Name='portrait'; Source='.tmp-phase15a/source/gemini_generated_video_44ddfde5.mp4'; Start='0'; Length='10'; Folder='present'},
  @{Name='akshara'; Source='.tmp-phase15b/source/akshara.mp4'; Start='0'; Length='4.25'; Folder='education'},
  @{Name='happy-valley'; Source='.tmp-phase15b/source/happy-valley.mp4'; Start='0'; Length='2.625'; Folder='education'},
  @{Name='vit-block'; Source='.tmp-phase15b/source/vit-block.mp4'; Start='1.5'; Length='3.75'; Folder='education'}
)
foreach ($clip in $clips) {
  $name = $clip.Name + '-4k.mp4'
  $filter = 'scale=3840:2160:flags=lanczos'
  if ($clip.Folder -eq 'education') {
    $filter = 'removelogo=filename=.tmp-phase15b/loop-review/corner-mask.pgm,' + $filter
  }
  $arguments = @(
    '-v','error','-y','-ss',$clip.Start,'-i',$clip.Source,'-t',$clip.Length,
    '-map','0:v:0','-an','-map_metadata','-1','-vf',$filter,
    '-c:v','libx264','-preset','fast','-crf','20','-profile:v','high','-level:v','5.1',
    '-threads','6','-g','24','-pix_fmt','yuv420p','-movflags','+faststart',"$staging/$name"
  )
  & $Encoder @arguments
  if ($LASTEXITCODE -ne 0) { throw "Encode failed for $name" }
}
foreach ($clip in $clips) {
  $name = $clip.Name + '-4k.mp4'
  Copy-Item -LiteralPath "$staging/$name" -Destination "public/journey/$($clip.Folder)/$name" -Force
}
Get-ChildItem -LiteralPath $staging -Filter '*-4k.mp4' | Select-Object Name,Length

