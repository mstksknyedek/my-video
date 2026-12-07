@echo off
chcp 65001 >nul
set "HEDEF=%~dp0PilPaneli.ps1"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s=(New-Object -ComObject WScript.Shell).CreateShortcut([Environment]::GetFolderPath('Startup')+'\Bluetooth Pil Paneli.lnk'); $s.TargetPath='powershell.exe'; $s.Arguments='-NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File \"%HEDEF%\"'; $s.WorkingDirectory='%~dp0'; $s.WindowStyle=7; $s.Save()"
echo.
echo Kuruldu. Panel bilgisayar her acildiginda kendiliginden baslayacak.
echo Simdi baslatiliyor...
start "" powershell -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "%HEDEF%"
pause
