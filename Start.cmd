@echo off
cd /d "%~dp0"
pushd angularwithasp.client
if not exist node_modules\.bin\ng.cmd call npm ci
if errorlevel 1 goto failed
popd
pushd AngularWithASP.Server
dotnet build
if errorlevel 1 goto failed
start "Weather API" cmd /k "dotnet run --no-build --launch-profile https"
popd
cd angularwithasp.client
echo Wait for Angular, then open http://127.0.0.1:4200/
call npm start
exit /b
:failed
echo Setup failed. Review the messages above.
pause
