$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech

$destination = Join-Path $PSScriptRoot '../../.tmp-phase7c/archived-zira.wav'
$voice = [System.Speech.Synthesis.SpeechSynthesizer]::new()
$format = [System.Speech.AudioFormat.SpeechAudioFormatInfo]::new(
  16000, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen,
  [System.Speech.AudioFormat.AudioChannel]::Mono)
try {
  $voice.SelectVoice('Microsoft Zira Desktop')
  $voice.SetOutputToWaveFile($destination, $format)
  $voice.Rate = -1
  $voice.Speak("Let's review the draft on Friday.")
  $voice.Rate = 0
  $voice.Speak('I will send the revised draft on Thursday.')
} finally {
  $voice.Dispose()
}
