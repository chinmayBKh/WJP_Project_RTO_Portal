@echo off
echo Starting RTO Backend Server...
echo.

echo Checking if MySQL is running...
netstat -an | find "3306" >nul
if errorlevel 1 (
    echo ERROR: MySQL is not running on port 3306
    echo Please start MySQL service first
    pause
    exit /b 1
)

echo MySQL is running ✓
echo.

cd RTO_boot
echo Starting Spring Boot application...
mvn spring-boot:run

pause