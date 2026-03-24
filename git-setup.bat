@echo off
cd /d "C:\Users\ZhuanZ1\.openclaw\workspace\exam-analyzer"
git init
git add .
git commit -m "Initial commit: AI Exam Analyzer"
git branch -M main
echo.
echo 请告诉我你的GitHub用户名和仓库名，格式如下：
echo git remote add origin https://github.com/你的用户名/exam-analyzer.git
echo git push -u origin main
pause
