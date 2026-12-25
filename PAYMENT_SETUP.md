# 收款与订课确认 · 准备清单

这套流程的三个渠道（PayPal / Alipay+ 海外 / Wise tag）**都不需要 API 对接**，统一走「网站给付款指引 → 学生付款 → 学生点我已付款 → Dora 邮箱核对到账通知 → Dora 在工作台最终确认/建议改期 → 系统自动发邮件」。

## 一、你需要准备的东西

### 1. 三个收款渠道（任选启用，至少开一个）

| 渠道 | 要准备什么 | 填到哪 |
|---|---|---|
| **PayPal** | 注册 PayPal 中国「个人卖家账户」（身份证实名即可，无需营业执照），拿到收款邮箱 | `PAY_PAYPAL` |
| **Alipay（海外汇款 / Alipay+）** | 学生通过支付宝合作的境外汇款平台 `remit.alipay.com` 汇款到你的支付宝；需要给出汇款平台网址、Alipay ID（账号）、姓、名 | `PAY_ALIPAY_REMIT_URL`、`PAY_ALIPAY_ID`、`PAY_ALIPAY_LAST_NAME`、`PAY_ALIPAY_FIRST_NAME` |
| **Wise** | 注册 Wise 个人账户，拿到你的 Wise tag（当前 `@liw89`） | `PAY_WISE_TAG` |

> 若日后拿到蚂蚁国际 Antom 的「链接支付」直达收款链接，可填 `PAY_ALIPAY_LINK`，页面会自动改成「打开付款链接」按钮；留空则按上面的汇款信息展示。

> 学生付款时要在备注里写订单号（系统自动生成，形如 `bk_xxxx`），方便你核对到账邮件对应哪一笔。

### 2. 价格与币种
- `PAY_CURRENCY`：默认 `USD`（可改 `HKD` / `GBP` / `EUR` 等）
- `PAY_TRIAL_PRICE`：30 分钟试听价，当前 `20`
- `PAY_REGULAR_PRICE`：60 分钟正课价，当前 `38`

### 3. 发邮件的邮箱（推荐 Gmail SMTP，无需自有域名）
- 发件人 `FROM_EMAIL = Chinese with Dora <doreme8812@gmail.com>`，`GMAIL_USER = doreme8812@gmail.com`
- 生成 Gmail **应用专用密码**（16 位，无需自有域名）：
  1. 打开 https://myaccount.google.com/security ，开启「两步验证」（2-Step Verification）
  2. 在同页进入「应用专用密码」（App passwords）→ 选择「邮件 / 其他（自定义名称如 Dora Booking）」→ 生成
  3. 把生成的 16 位密码（可带空格）填入 `.env` 的 `GMAIL_APP_PASSWORD`
  4. 重启 `node booking-site/server.js`，`/api/health` 返回 `emailProvider: "gmail-smtp"` 即生效
- 原理：后端用 Node 内置 TLS 直连 `smtp.gmail.com:465`，零第三方依赖；验证邮件、付款指引、确认邮件、课前 8h/1h 提醒、改期邮件都会真发到学生邮箱，并带 `.ics` 日历附件
- 备用方案 B：若日后买了自有域名（如 `chinesewithdora.com`），可在 [resend.com](https://resend.com) 验证域名并把 Key 填到 `RESEND_API_KEY`；两个方案只需启用一个
- 两个都留空时进开发 outbox（`data/outbox/` + 控制台），适合本地测试

### 4. 两个令牌（必须一致）
- 订课后端 `.env` 里的 `ADMIN_TOKEN`：改成一串随机长字符串
- 工作台 `.env` 里的 `VITE_BOOKING_ADMIN_TOKEN`：填**同一个**值
- 工作台 `.env` 里的 `VITE_BOOKING_API`：填订课后端实际访问地址（本地 `http://localhost:3000`，上线后填正式域名）

## 二、怎么运行

1. 把 `booking-site/.env.example` 复制为 `booking-site/.env`，填好上面的值
2. 启动订课后端：`node booking-site/server.js`（它同时托管学生订课页和 API）
3. 把 `teaching-assistant/.env.example` 复制为 `teaching-assistant/.env`，填好 API 地址与令牌，重新构建工作台
4. 工作台登录 → 顶部「订课管理」标签：每 20 秒自动刷新，看到待确认订单后先在邮箱核对该笔到账，再点「确认订课时间」或「建议更换时间」

## 三、完整流程（自动化部分）

1. 学生选时间 → 填姓名/邮箱/母语/第二语言 → 设密码注册
2. 系统发**验证邮件** → 学生点链接验证邮箱
3. 验证后订单进入 `awaiting_payment`，系统发**付款指引邮件**（含金额、订单号、三种收款方式），订课页「My bookings」也显示付款指引
4. 学生付款后点「**I've paid**」→ 订单进入 `awaiting_teacher`，系统发「已记录付款，等待 Dora 最终确认」给学生，同时发 `[Action needed]` 通知到 Dora 邮箱
5. Dora 在**工作台「订课管理」**看到订单 + 日历冲突提示：
   - 点「**确认订课时间**」→ 订单转 `confirmed`，系统发**确认邮件**（含 Google/iCal 日历链接），并排入课前 **8 小时 / 1 小时**提醒
   - 点「**建议更换时间**」并填理由 → 订单转 `needs_reschedule`，系统发**改期说明邮件**给学生；学生重选时间时**沿用已付款，无需重复支付**
6. 两个站点始终独立部署，仅通过后端 API 交换订单与邮件

## 四、时区规则
- 可预约窗口固定为**北京时间 08:00–22:00（UTC+8）**，每小时一个时段
- 日历按学生**自己浏览器的本地日期**分列，时间自动换算成学生本地时区
- 确认邮件同时列出学生本地时间与北京时间，避免跨时区误解

## 五、上线部署（两步外部操作）

### 第 1 步：取得发信凭证（重要：Railway 免费套餐封 SMTP，必须用 Brevo HTTPS API）

**先说结论**：Railway 的 Free / Trial / Hobby 套餐**封锁出站 SMTP 端口（25/465/587/2525）**，只有 Pro（$20/月起）及以上才放行。所以即便填了 Gmail 应用专用密码、`/api/health` 显示 `gmail-smtp`，真实发信仍会超时、学生收不到邮件。

**推荐方案：Brevo 免费 HTTPS API（走 443 端口，不受封锁；无需自有域名）**
1. 打开 https://www.brevo.com 注册免费账号（300 封/天，不用信用卡）
2. 注册时填发件邮箱 `doreme8812@gmail.com`，Brevo 会发一封验证邮件，点链接验证这个**单个发件地址**即可（不需要买域名、不需要配 DNS）
3. 右上角头像 → **SMTP & API** → **API Keys** → **Generate a new API key** → 复制 `xkeysib-...` 开头的密钥
4. 在 Railway 服务 Variables 里加 `BREVO_API_KEY=xkeysib-...` 并重新部署；`/api/health` 显示 `"emailProvider": "brevo"` 即生效
5. 用管理员令牌一键发测试邮件验证真实送达：
   ```bash
   curl -X POST https://<域名>/api/admin/test-email \
     -H "Authorization: Bearer <ADMIN_TOKEN>" \
     -H "Content-Type: application/json" \
     -d '{"to":"doreme8812@gmail.com"}'
   ```
   返回 `{"ok": true, "provider": "brevo"}` 且收件箱收到邮件，即全链路打通。

发信通道优先级：**Brevo HTTPS API > Gmail SMTP > Resend API > 本地 outbox**。Brevo 一旦设置即优先使用，下面 Gmail/QQ 的 SMTP 配置作为本地或 Pro 套餐备用。

---

**备用方案 A：Gmail 应用专用密码（仅在本地运行或 Railway Pro 及以上套餐有效）**

**方案 A：Gmail 应用专用密码（推荐先试）**
1. **直达链接**：浏览器打开 https://myaccount.google.com/apppasswords ，登录 `doreme8812@gmail.com`（不要从 Gmail 里的「设置」找，它不在 Gmail 内，而在 Google 账号设置里）
2. 若提示「此设置不适用于你的账号」或找不到入口，按顺序排查：
   - **两步验证未开**：先打开 https://myaccount.google.com/security →「两步验证」→ 开启并完成手机验证，再回到上面的直达链接
   - **两步验证只绑定了安全密钥**：需另加一个验证方式（Google 提示或身份验证器 App），应用专用密码才会出现
   - **开启了「进阶保护」(Advanced Protection)**：该功能禁止应用专用密码，需关闭，或改用下面方案 B
   - **公司是 Workspace 托管账号**：管理员可能禁用了，改用方案 B
   - **确认右上角头像是 `doreme8812@gmail.com`**，别登录到别的账号
3. 「选择应用」选「邮件」或「其他」，名称填 `Dora Booking`，点「生成」
4. 复制一次性 16 位密码（形如 `abcd efgh ijkl mnop`，只显示这一次）
5. 填入 `.env` 的 `GMAIL_APP_PASSWORD=`（本地）或 Render 控制台同名变量（线上）

**方案 B：改用 QQ 邮箱 / 163 邮箱授权码（Gmail 开不了时）**
无需自有域名，国内网络也更稳定。以 QQ 邮箱为例：
1. 打开 https://mail.qq.com → 设置 → 账户 → 找到「POP3/IMAP/SMTP/Exchange/CardDAV/CalDAV 服务」→ 开启「IMAP/SMTP 服务」
2. 按提示发短信验证，获得 **16 位授权码**（不是 QQ 登录密码）
3. 修改 `.env`（或 Render 环境变量）：
   - `SMTP_HOST=smtp.qq.com`
   - `SMTP_PORT=465`
   - `GMAIL_USER=你的QQ号@qq.com`
   - `GMAIL_APP_PASSWORD=16位授权码`
   - `FROM_EMAIL=Chinese with Dora <你的QQ号@qq.com>`（发件人必须与登录账号一致）
4. 163 邮箱对应 `SMTP_HOST=smtp.163.com`、`SMTP_PORT=465`，授权码在 163 邮箱「设置 → POP3/SMTP/IMAP」里开启获取

填好后重启 `node server.js`，访问 `/api/health` 看到 `"emailProvider": "gmail-smtp"` 即真发邮件生效（该标识是发信通道名，用 QQ/163 时也显示它）。留空则进本地 outbox 测试。

### 第 2 步：把合并后的整站部署到 Railway（推荐，约 8 分钟）
**一个仓、一个网站**：官网首页 + 工具库 + 订课已全部合并到已有仓库 `chinese-game-studio`（`/Users/Dora_1/WorkBuddy/Claw/chinese-game-studio`，GitHub 远端 `doreme8812-droid/chinese-game-studio`），订课是其中的一个部分（`booking.html`）。已备好 `package.json` 与 `railway.json`，Railway 运行 `node server.js` 会同时托管整站页面和 `/api`。**无需填写 `BASE_URL`**——`server.js` 会自动读取 Railway 注入的 `RAILWAY_PUBLIC_DOMAIN` 拼出邮件里的验证链接。

1. 用 GitHub Desktop 把 `chinese-game-studio` 的本次改动提交并 **Push origin**（`.env` 与 `data/` 已加入 `.gitignore`，密钥和订单不会上传）
2. 打开 https://railway.com → **Start a New Project** → **Deploy from GitHub repo** → 选 `doreme8812-droid/chinese-game-studio`（首次需授权 Railway 访问 GitHub）
3. Railway 自动部署，等状态变 `Active`。默认域名形如 `https://chinese-game-studio-production-xxxx.up.railway.app`（在服务的 **Settings → Networking → Public Domain** 查看/生成）
4. 进入服务 → **Variables** → **Raw Editor**，一次性粘贴以下变量（把 `<Brevo密钥>` 换成第 1 步的 `xkeysib-...`；`<随机会话密钥>` 和 `<后台令牌>` 用自己生成的随机长字符串，并把 `<后台令牌>` 同时填进工作台 `.env` 的 `VITE_BOOKING_ADMIN_TOKEN` 保持一致）：

> ⚠️ **安全提醒**：本文件会随 GitHub 仓库公开，**绝不要把真实的 `ADMIN_TOKEN`、`SESSION_SECRET`、`BREVO_API_KEY` 写进本文件或任何入库文件**。它们只填在 Railway 的 Variables 里（以及工作台本地 `.env`，该文件已被 `.gitignore` 排除）。曾经写进本文件的旧令牌已作废，请务必用新值。

```
NODE_ENV=production
BASE_URL=https://chinese-game-studio-production.up.railway.app
FROM_EMAIL=Chinese with Dora <doreme8812@gmail.com>
BREVO_API_KEY=<Brevo密钥>
SESSION_SECRET=<随机会话密钥>
ADMIN_TOKEN=<后台令牌>
ALLOWED_ORIGIN=*
PAY_CURRENCY=USD
PAY_TRIAL_PRICE=20
PAY_REGULAR_PRICE=38
PAY_PAYPAL=doreme8812@gmail.com
PAY_WISE_TAG=@liw89
PAY_ALIPAY_REMIT_URL=https://remit.alipay.com
PAY_ALIPAY_ID=doreme8812@gmail.com
PAY_ALIPAY_LAST_NAME=LI
PAY_ALIPAY_FIRST_NAME=WEN SHUN
PAY_NOTE=Include your booking ID and name in the payment note.
```
   - 若用 QQ/163 邮箱，`SMTP_HOST`/`SMTP_PORT`/`GMAIL_USER`/`FROM_EMAIL` 按方案 B 改
   - `ADMIN_TOKEN` 必须与工作台 `.env` 的 `VITE_BOOKING_ADMIN_TOKEN` 一致（两处填同一个新值，勿写入本文件）
5. **挂载持久盘（重要，避免重启丢订单）**，分两处操作：
   - 服务 → **Variables** → 加一行 `DATA_DIR=/data`（告诉程序把订单存到 `/data`）
   - 挂硬盘（Railway 新版：**Settings 里没有 Volumes 菜单**，见下方说明）：回到**项目主画布** → 按 `⌘K`（Windows 用 `Ctrl+K`）打开命令面板 → 搜 `Volume` → 选 **Create Volume**；或在项目画布空白处**右键** → 选创建 Volume。然后选当前服务 `chinese-game-studio`，**Mount Path** 填 `/data`
   - 挂完 Railway 会自动重新部署一次。Railway 免费版含 0.5GB 卷空间，够存少量订单
6. 打开 `https://<你的Railway域名>/api/health` 验证：`emailProvider` 应为 `brevo`（免费套餐 SMTP 被封，务必用 Brevo；显示 `gmail-smtp` 不代表邮件能发出）；`baseUrl` 应为 `https://<你的Railway域名>`（若显示 `http://localhost:8080`，在 Variables 里显式加一行 `BASE_URL=https://<你的Railway域名>`）；`pay` 含全部收款信息
7. 用第 1 步的 `/api/admin/test-email` 发一封测试邮件到自己的邮箱，确认真实送达——这是唯一能证明邮件通道真正可用的验证
7. 把工作台 `teaching-assistant/.env` 的 `VITE_BOOKING_API` 改成 `https://<你的Railway域名>`，重新构建工作台（`npm run build`），顶部「订课管理」即可连上线上订单

**费用与限制**：Railway 新账号有 30 天试用（含 $5 额度，不用信用卡）；之后 Free 计划每月含 $1 额度、服务无访问 5–10 分钟会休眠（首次访问需等约 30 秒唤醒）；要常驻不休眠可升 Hobby（$5/月，含 $5 额度）。持久盘在 Free 计划即可用。

### 备选：部署到 Render
若更熟悉 Render，也可用已备好的 `render.yaml` 走 Blueprint 部署：https://dashboard.render.com → **New +** → **Blueprint** → 连接仓库，填 `GMAIL_APP_PASSWORD` 与 `ADMIN_TOKEN`（同上值）即可。`BASE_URL` 同样会自动读取 Render 的 `RENDER_EXTERNAL_HOSTNAME`。注意 Render 免费版**无持久磁盘**，重启会清空订单，正式收学生前需升级 Starter（约 $7/月）并挂载 `/data` 磁盘。

### 关于 `https://chinese-game-studio.netlify.app/`
这是纯静态托管，只能放页面，跑不了 Node 后端（`/api/health` 返回 404）。它可继续作为官网/工具库首页，但订课页与验证链接必须指向 Railway 后端域名。若想让 Netlify 域名也能用，可在 Netlify 站点加 `_redirects` 把 `/api/*` 代理到 Railway 地址，但简单起见直接用 Railway 域名给学生最稳妥。
