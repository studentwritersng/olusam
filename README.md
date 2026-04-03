# Olusam Civil Construction — Deployment Guide

Full-stack construction company website with admin dashboard, smart booking, and live material price ticker.

**Stack:** React + TypeScript + Vite · Express + Prisma + SQLite · CyberPanel VPS

---

## Part 1 — Push to GitHub (from your local machine)

### 1.1 Create the GitHub repository

1. Go to [github.com](https://github.com) and sign in.
2. Click the **+** icon (top right) → **New repository**.
3. Set:
   - **Repository name:** `olusam-civil`
   - **Visibility:** Private
   - Leave "Add a README" **unticked** (you already have one)
4. Click **Create repository**.
5. Copy the URL shown — e.g. `https://github.com/YOUR_USERNAME/olusam-civil.git`

### 1.2 Create a Personal Access Token (GitHub no longer accepts passwords)

1. GitHub → top-right avatar → **Settings**.
2. Scroll to the bottom → **Developer settings**.
3. **Personal access tokens → Tokens (classic) → Generate new token (classic)**.
4. Give it a name, set expiry, tick the **repo** scope.
5. Click **Generate token** — copy it immediately (you won't see it again).
6. Save it somewhere safe — you'll use it as your password when pushing.

### 1.3 Initialise Git and push from your local machine

Open a terminal in your project root folder:

```bash
git init
git add .
git commit -m "Initial commit — Olusam Civil platform"
git remote add origin https://github.com/YOUR_USERNAME/olusam-civil.git
git branch -M main
git push -u origin main
```

When prompted:
- **Username:** your GitHub username
- **Password:** paste the Personal Access Token (not your GitHub password)

### 1.4 Verify

Visit `https://github.com/YOUR_USERNAME/olusam-civil` and confirm your files are there.
Make sure these files are **NOT** listed (they are gitignored — good):
- `.env`
- `server/.env`
- `server/prisma/olusam.db`

---

## Part 2 — Access the CyberPanel Terminal

CyberPanel has a built-in browser terminal — this replaces SSH entirely.

1. Log into CyberPanel at `https://YOUR_VPS_IP:8090`.
2. In the left sidebar go to **Server → Terminal** (or search "Terminal" in the top search bar).
3. A black terminal window opens in your browser.
4. All commands in this guide are run inside that terminal.

> Every command block below is meant to be pasted into the CyberPanel Terminal.

---

## Part 3 — Install Node.js on the VPS

Run these one at a time in the CyberPanel Terminal:

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs
node -v
npm -v
```

You should see `v20.x.x` for Node. If you see an older version, run:

```bash
npm install -g n
n 20
```

---

## Part 4 — Install PM2

PM2 keeps the API server alive after you close the browser and restarts it if it crashes.

```bash
npm install -g pm2
pm2 -v
```

---

## Part 5 — Create a website in CyberPanel

1. In CyberPanel sidebar → **Websites → Create Website**.
2. Fill in:
   - **Domain:** your domain e.g. `olusamccc.com`
   - **Email:** your email
   - **PHP:** select **None** (this is a Node.js app)
   - **SSL:** tick **SSL** if you want HTTPS set up now
3. Click **Create Website**.

CyberPanel will create a folder at `/home/olusamccc.com/public_html/`.

---

## Part 6 — Clone the GitHub repo onto the VPS

In the CyberPanel Terminal:

```bash
cd /home/olusamccc.com/public_html
git init
git remote add origin https://github.com/YOUR_USERNAME/olusam-civil.git
git pull origin main
```

When prompted for credentials:
- **Username:** your GitHub username
- **Password:** your Personal Access Token

To avoid typing credentials every time, save them:

```bash
git config --global credential.helper store
git pull origin main
```

Enter credentials once — they are saved for future pulls.

---

## Part 7 — Create environment files on the VPS

These are gitignored so you must create them manually. Use the CyberPanel **File Manager** or Terminal.

### Option A — Using CyberPanel File Manager

1. CyberPanel sidebar → **Websites → List Websites → Manage** (your domain).
2. Click **File Manager**.
3. Navigate to `/home/olusamccc.com/public_html/`.
4. Click **New File** → name it `.env` → click **Edit** → paste:

```env
VITE_API_URL=http://localhost:4000
```

Save.

5. Navigate into the `server/` folder.
6. Click **New File** → name it `.env` → click **Edit** → paste:

```env
DATABASE_URL="file:./prisma/olusam.db"
PORT=4000
CLIENT_ORIGIN=https://olusamccc.com

SMTP_HOST=mail.olusamccc.qzz.io
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=info@olusamccc.qzz.io
SMTP_PASS=YOUR_REAL_EMAIL_PASSWORD

ADMIN_EMAIL=info@olusamccc.qzz.io
ADMIN_SECRET=YOUR_STRONG_ADMIN_SECRET
```

Save.

### Option B — Using the Terminal

```bash
cd /home/olusamccc.com/public_html

# Frontend .env
cat > .env << 'EOF'
VITE_API_URL=http://localhost:4000
EOF

# Backend .env
cat > server/.env << 'EOF'
DATABASE_URL="file:./prisma/olusam.db"
PORT=4000
CLIENT_ORIGIN=https://olusamccc.com
SMTP_HOST=mail.olusamccc.qzz.io
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=info@olusamccc.qzz.io
SMTP_PASS=YOUR_REAL_EMAIL_PASSWORD
ADMIN_EMAIL=info@olusamccc.qzz.io
ADMIN_SECRET=YOUR_STRONG_ADMIN_SECRET
EOF
```

---

## Part 8 — Build and start the application

Run all of these in the CyberPanel Terminal:

```bash
cd /home/olusamccc.com/public_html
```

### 8.1 Build the backend

```bash
cd server
npm install
npx prisma generate
npx prisma db push
npx tsc
node dist/seed.js
```

> `node dist/seed.js` seeds the database with the 6 projects and material prices.
> Only run this **once**. Running it again is safe (it uses upsert) but not necessary.

### 8.2 Start the API with PM2

```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

Copy and run the command that `pm2 startup` prints — it looks like:
```bash
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u root --hp /root
```

### 8.3 Build the frontend

```bash
cd /home/olusamccc.com/public_html
npm install
npm run build
```

This creates a `dist/` folder with the compiled React app.

---

## Part 9 — Configure CyberPanel to serve the site

### 9.1 Point the site to the React build folder

1. CyberPanel → **Websites → List Websites → Manage** your domain.
2. Click **vHost Conf**.
3. Find the line that says `DocumentRoot` and change it to:
   ```
   DocumentRoot /home/olusamccc.com/public_html/dist
   ```
4. Add these lines inside the `<VirtualHost>` block (after DocumentRoot):

```apache
<Directory /home/olusamccc.com/public_html/dist>
    Options -Indexes
    AllowOverride All
    Require all granted
    FallbackResource /index.html
</Directory>

ProxyPass /api http://localhost:4000/api
ProxyPassReverse /api http://localhost:4000/api
```

5. Click **Save** then **Restart Web Server**.

### 9.2 Enable SSL (free Let's Encrypt)

1. CyberPanel → **SSL → Manage SSL**.
2. Select your domain → click **Issue SSL**.
3. Wait ~30 seconds — HTTPS is now active.

---

## Part 10 — Auto-deploy when you push to GitHub

This makes your VPS automatically pull and rebuild every time you push to GitHub.

### 10.1 Create the deploy script

In the CyberPanel Terminal:

```bash
cat > /home/olusamccc.com/public_html/deploy.sh << 'EOF'
#!/bin/bash
set -e
echo "=== Deploy started: $(date) ==="

cd /home/olusamccc.com/public_html

git pull origin main

cd server
npm install --omit=dev
npx prisma generate
npx tsc

cd ..
npm install
npm run build

pm2 restart olusam-api

echo "=== Deploy complete: $(date) ==="
EOF

chmod +x /home/olusamccc.com/public_html/deploy.sh
```

Test it:

```bash
bash /home/olusamccc.com/public_html/deploy.sh
```

### 10.2 Create the webhook listener

```bash
cat > /home/olusamccc.com/webhook.js << 'EOF'
const http = require("http");
const { execSync } = require("child_process");
const crypto = require("crypto");

const SECRET = "YOUR_WEBHOOK_SECRET";
const PORT = 9000;

http.createServer((req, res) => {
  if (req.method !== "POST" || req.url !== "/deploy") {
    res.writeHead(404); res.end(); return;
  }
  let body = "";
  req.on("data", c => body += c);
  req.on("end", () => {
    const sig = req.headers["x-hub-signature-256"] || "";
    const expected = "sha256=" + crypto.createHmac("sha256", SECRET).update(body).digest("hex");
    if (sig !== expected) { res.writeHead(401); res.end("Unauthorized"); return; }
    res.writeHead(200); res.end("Deploying...");
    try {
      execSync("bash /home/olusamccc.com/public_html/deploy.sh >> /var/log/olusam-deploy.log 2>&1");
    } catch (e) { console.error("Deploy failed:", e.message); }
  });
}).listen(PORT, () => console.log("Webhook listening on port " + PORT));
EOF
```

Start it with PM2:

```bash
pm2 start /home/olusamccc.com/webhook.js --name olusam-webhook
pm2 save
```

### 10.3 Open port 9000 in CyberPanel firewall

1. CyberPanel → **Security → Firewall**.
2. Click **Add Rule**.
3. Set: **Port** = `9000`, **Protocol** = `TCP`, **Action** = `ACCEPT`.
4. Click **Add Rule**.

### 10.4 Add the webhook in GitHub

1. Go to your GitHub repo → **Settings → Webhooks → Add webhook**.
2. Fill in:
   - **Payload URL:** `http://YOUR_VPS_IP:9000/deploy`
   - **Content type:** `application/json`
   - **Secret:** the same `YOUR_WEBHOOK_SECRET` from `webhook.js`
   - **Which events:** Just the **push** event
3. Click **Add webhook**.

GitHub will send a test ping — you should see a green tick.

---

## Part 11 — Day-to-day workflow

Once everything is set up, updating the live site is just:

```bash
# On your local machine:
git add .
git commit -m "describe your change"
git push origin main
```

GitHub fires the webhook → VPS pulls the code → rebuilds → PM2 restarts the API → site is live within ~90 seconds.

### Check deploy logs on the VPS (CyberPanel Terminal):

```bash
cat /var/log/olusam-deploy.log        # full deploy output
pm2 logs olusam-api --lines 30        # API server logs
pm2 logs olusam-webhook --lines 10    # webhook trigger logs
pm2 status                            # see all running processes
```

---

## Quick reference

| Task | Command (run in CyberPanel Terminal) |
|------|--------------------------------------|
| Restart API | `pm2 restart olusam-api` |
| View API logs | `pm2 logs olusam-api` |
| Manual deploy | `bash /home/olusamccc.com/public_html/deploy.sh` |
| Rebuild frontend only | `cd /home/olusamccc.com/public_html && npm run build` |
| Check PM2 processes | `pm2 status` |
| View deploy history | `cd /home/olusamccc.com/public_html && git log --oneline -10` |

---

## Project structure

```
/
├── src/                    # React frontend source
│   ├── pages/              # Index, About, Services, Projects, Booking, Contact, Admin
│   ├── components/         # Navbar, Footer, MarketTicker, BookingWidget, shared UI
│   └── lib/api.ts          # All API fetch calls
├── server/                 # Express backend
│   ├── src/
│   │   ├── index.ts        # Server entry point (port 4000)
│   │   ├── routes/         # bookings, contact, prices, projects, users, documents
│   │   └── lib/            # Prisma singleton, Nodemailer mailer
│   ├── prisma/
│   │   ├── schema.prisma   # Database models
│   │   └── olusam.db       # SQLite database (gitignored — created on server)
│   ├── dist/               # Compiled JS output (gitignored)
│   └── ecosystem.config.js # PM2 config
├── dist/                   # Compiled React app (gitignored — built on server)
├── .env.example            # Frontend env template
├── server/.env.example     # Backend env template
└── deploy.sh               # Auto-deploy script (created on server)
```
