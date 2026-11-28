# Lab 01: Manual Git Setup, SSH Keys & First Push

**Goal:** Configure Git on your laptop, connect to GitHub securely using SSH (without relying on AI or passwords), and push your first repository.

---

## Part A: Configure Your Local Git Identity

Open **Git Bash** (Windows) or **Terminal** (macOS/Linux) and run:

```bash
git --version
git config --global user.name "Your Full Name"
git config --global user.email "your-github-email@example.com"
git config --global init.defaultBranch main
```

Verify your settings:

```bash
git config --list
```

> **Checkpoint:** Make sure `user.email` matches the primary email on your GitHub account.

---

## Part B: Connect to GitHub (HTTPS vs SSH)

> **Why two methods?** University Wi-Fi often blocks SSH (port 22). **HTTPS** uses port 443 and works everywhere; **SSH** uses a cryptographic key pair (great for macOS / personal networks).

### Option 1: Windows / Campus Wi-Fi (HTTPS + Browser or PAT)
1. When creating or cloning a repo on GitHub, select the **HTTPS** tab (`https://github.com/YOUR_USERNAME/dcc-git-lab1.git`).
2. When you run `git push` for the first time, **Git Credential Manager** will open a popup.
3. Click **Sign in with your browser** (recommended) and authorize Git.
   - *Fallback:* Generate a **Personal Access Token (PAT)** at **GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)** with `repo` scope, and paste it as your password.

### Option 2: macOS (SSH Key Setup)
*(Note: If campus Wi-Fi blocks port 22, switch to a mobile hotspot for `ssh -T` / `git push`, or configure `ssh.github.com:443`.)*

1. Check if you already have an Ed25519 SSH key:
   ```bash
   ls -la ~/.ssh
   ```
2. If you do **not** see `id_ed25519.pub`, generate one:
   ```bash
   ssh-keygen -t ed25519 -C "your-github-email@example.com"
   ```
3. Display your **public** key and copy it:
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```
4. On GitHub: **Settings → SSH and GPG keys → New SSH key** → paste `ssh-ed25519 ...` and save.
5. Test the connection:
   ```bash
   ssh -T git@github.com
   ```

---

## Part C: Create a Local Repo & Push to GitHub

1. On GitHub, click **+** → **New repository**.
   - Name it `dcc-git-lab1`
   - Leave **Add a README file** unchecked (we will create it locally).
   - Click **Create repository**.
2. In your terminal:
   ```bash
   mkdir dcc-git-lab1
   cd dcc-git-lab1
   git init
   echo "# DCC Git Lab 1" > README.md
   git status
   git add README.md
   git commit -m "docs: add initial README"
   ```
3. Link your local repo to GitHub:
   ```bash
   # Windows / Campus Wi-Fi (HTTPS):
   git remote add origin https://github.com/YOUR_USERNAME/dcc-git-lab1.git

   # OR macOS (SSH):
   # git remote add origin git@github.com:YOUR_USERNAME/dcc-git-lab1.git

   git remote -v
   git push -u origin main
   ```
4. Refresh your GitHub repo page in the browser. Your `README.md` and commit are live!
