@echo off
rem codex-buddy: CodexBuddy command line for the user AI (see %USERPROFILE%\.codexbuddy\skill\SKILL.md).
rem CodexBuddy.exe is a window program, so its output goes through a file and is printed here.
setlocal
chcp 65001 >nul
set "CLI_OUT=%TEMP%\codexbuddy-cli-%RANDOM%%RANDOM%.txt"
"%~dp0..\..\CodexBuddy.exe" --run-script "%~dp0..\app.asar\dist\cli\codex-buddy.js" %* > "%CLI_OUT%" 2>&1
set "CLI_CODE=%ERRORLEVEL%"
type "%CLI_OUT%"
del "%CLI_OUT%" >nul 2>&1
exit /b %CLI_CODE%
