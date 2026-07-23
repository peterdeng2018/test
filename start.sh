#!/bin/bash
# 央企考核系统 - 快速启动脚本
cd /workspace

# 1. 清理干扰文件
mkdir -p docs
mv "TR考核系统功能清单.html" docs/ 2>/dev/null

# 2. 检查依赖
if [ ! -f node_modules/.bin/vite ]; then
  echo ">>> 安装依赖..."
  pnpm install --silent 2>&1 | tail -3
fi

# 3. 检查构建产物
if [ ! -f dist/index.html ]; then
  echo ">>> 构建项目..."
  node_modules/.bin/vite build 2>&1 | tail -3
fi

# 4. 杀掉旧进程
pkill -f "http.server" 2>/dev/null
pkill -f "vite" 2>/dev/null
sleep 1

# 5. 启动服务器
echo ">>> 启动服务器 (端口 5173)..."
cd /workspace/dist && python3 -m http.server 5173 --bind 0.0.0.0 &
SERVER_PID=$!
sleep 2

# 6. 验证
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:5173/ 2>/dev/null)
if [ "$HTTP_CODE" = "200" ]; then
  echo ">>> 启动成功! PID=$SERVER_PID  http://localhost:5173/"
else
  echo ">>> 启动失败! HTTP=$HTTP_CODE"
fi
