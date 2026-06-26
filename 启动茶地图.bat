@echo off
chcp 65001 >nul
echo 正在启动茶地图服务器...
cd /d "%~dp0"
start http://localhost:8775/tea-map-platform.html
python -c "import http.server,os,socketserver; os.chdir(os.path.dirname(os.path.abspath('__file__'))); PORT=8775; Handler=http.server.SimpleHTTPRequestHandler; httpd=socketserver.TCPServer(('',PORT),Handler); print('茶地图已启动：http://localhost:%%d' %% PORT); httpd.serve_forever()"
