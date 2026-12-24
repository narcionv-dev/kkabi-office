# 관리자 권한 PowerShell에서 이 파일이 있는 폴더에서 실행하세요.
# 로그인할 때마다 화면을 "복제" 모드로 되돌리는 예약 작업을 등록합니다.
$bat = Join-Path $PSScriptRoot "복제로_돌리기.bat"
$action = New-ScheduledTaskAction -Execute "cmd.exe" -Argument "/c `"$bat`""
$trigger = New-ScheduledTaskTrigger -AtLogOn
$principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive -RunLevel Limited
Register-ScheduledTask -TaskName "화면 복제 모드 고정" -Action $action -Trigger $trigger -Principal $principal -Force
Write-Host "등록 완료. 로그인할 때마다 복제 모드로 돌아갑니다."
