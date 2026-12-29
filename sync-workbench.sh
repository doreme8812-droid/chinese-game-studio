#!/bin/bash
# ============================================================
# 把「Dora's Journal 教学工作台」的最新构建产物同步到主站 /workbench/
#
# 用法（工作台改版后跑一次即可）：
#   1. 在 teaching-assistant 里构建：cd /Users/Dora_1/WorkBuddy/Claw/workbench/teaching-assistant && npm run build
#   2. 运行本脚本：bash sync-workbench.sh
#   3. 提交并推送 chinese-game-studio，Railway 自动重新部署生效
#
# 说明：工作台构建配置 base: '/workbench/'，产物用绝对子路径，挂在同域名下运行。
# ============================================================

SRC="/Users/Dora_1/WorkBuddy/Claw/workbench/teaching-assistant/dist"
DST="/Users/Dora_1/WorkBuddy/Claw/chinese-game-studio/workbench"

if [ ! -f "$SRC/index.html" ]; then
  echo "❌ 找不到工作台构建产物：$SRC/index.html"
  echo "请先在 teaching-assistant 项目里执行：npm run build"
  exit 1
fi

mkdir -p "$DST/assets"
# 清空旧 assets（文件名带 hash，不清会越积越多）
rm -f "$DST/assets"/*

cp "$SRC"/*.html "$SRC"/*.json "$SRC"/*.png "$SRC"/*.svg "$DST/" 2>/dev/null
cp "$SRC/assets"/*.js "$SRC/assets"/*.css "$DST/assets/" 2>/dev/null

echo "✅ 工作台已同步到：$DST"
ls -1 "$DST" "$DST/assets"
echo ""
echo "下一步：提交推送 chinese-game-studio，Railway 重新部署后生效。"
