@echo off
echo ========================================
echo BINGSEN GEAR 网站部署助手
echo ========================================
echo.
echo 请选择部署方式：
echo.
echo 1. 使用 FileZilla (FTP)
echo 2. 使用 cPanel 文件管理器
echo 3. 使用 SSH/SFTP
echo 4. 查看部署指南
echo.
set /p choice="请选择 (1-4): "

if "%choice%"=="1" goto ftp
if "%choice%"=="2" goto cpanel
if "%choice%"=="3" goto ssh
if "%choice%"=="4" goto guide
goto end

:ftp
echo.
echo ========================================
echo FileZilla FTP 部署说明
echo ========================================
echo.
echo 1. 下载并安装 FileZilla: https://filezilla-project.org/
echo 2. 打开 FileZilla
echo 3. 输入 FTP 连接信息：
echo    主机: ftp.bingsengear.com
echo    用户名: [您的用户名]
echo    密码: [您的密码]
echo    端口: 21
echo 4. 连接到服务器
echo 5. 找到 public_html 或 www 文件夹
echo 6. 删除该文件夹中所有现有文件（先备份！）
echo 7. 将当前文件夹中所有文件拖放到 public_html
echo 8. 保持文件夹结构完整
echo.
pause
goto end

:cpanel
echo.
echo ========================================
echo cPanel 文件管理器部署说明
echo ========================================
echo.
echo 1. 登录 cPanel: https://www.bingsengear.com/cpanel
echo 2. 找到"文件管理器"
echo 3. 进入 public_html 文件夹
echo 4. 点击"上传"按钮
echo 5. 选择当前文件夹中的所有文件
echo 6. 等待上传完成
echo 7. 检查文件是否在正确位置
echo.
pause
goto end

:ssh
echo.
echo ========================================
echo SSH/SFTP 部署说明
echo ========================================
echo.
echo 1. 使用 SSH 客户端连接到服务器
echo 2. 执行以下命令：
echo.
echo    # 备份现有文件
echo    cd /var/www/html/bingsengear.com
echo    tar -czf backup-$(date +%%Y%%m%%d).tar.gz .
echo.
echo    # 删除旧文件
echo    rm -rf *
echo.
echo    # 上传新文件（在本地终端执行）
echo    scp -r ./* username@your-server-ip:/var/www/html/bingsengear.com/
echo.
echo    # 设置权限
echo    chmod -R 755 /var/www/html/bingsengear.com
echo    find /var/www/html/bingsengear.com -type f -exec chmod 644 {} \;
echo.
pause
goto end

:guide
echo.
echo ========================================
echo 部署指南
echo ========================================
echo.
echo 详细部署指南请查看文件：
echo UPLOAD_TO_WWW_BINGSENGEAR_COM.md
echo.
echo 或访问：https://www.bingsengear.com
echo.
pause
goto end

:end
echo.
echo ========================================
echo 部署文件准备完成！
echo ========================================
echo.
echo 当前文件夹包含所有网站文件：
echo.
dir /b
echo.
echo 请按照指南上传到 www.bingsengear.com
echo.
pause