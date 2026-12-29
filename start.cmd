@echo off
cd /d "%~dp0"
call npm.cmd --prefix backend install || goto fail
call npm.cmd --prefix frontend install || goto fail
call npm.cmd --prefix frontend run build || goto fail
echo Open http://localhost:5000 once the server is running
call npm.cmd --prefix backend start || goto fail
exit /b
:fail
echo Check Node 24, npm access and MongoDB settings in backend\.env.
pause
exit /b 1
