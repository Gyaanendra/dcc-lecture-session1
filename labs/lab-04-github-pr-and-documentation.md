# Lab 04: Pull Requests, `.gitignore`, & Documentation Planning

**Goal:** Practice the real industry workflow — adding a `.gitignore`, writing a structured `README.md`, pushing a feature branch, and opening a Pull Request (PR) on GitHub.

---

## Step 1: Add a `.gitignore` Before Creating Sensitive Files

Inside your `dcc-git-lab1` repo:

```bash
git switch -c docs/project-setup
```

Create a `.gitignore` file with:
```text
# Environment & secrets
.env
*.key

# Dependencies & OS junk
node_modules/
__pycache__/
.DS_Store
```

Now create a fake `.env` file to test that Git ignores it:
```bash
echo "SECRET_API_KEY=12345" > .env
git status
```
> **Checkpoint:** `.env` should **NOT** appear in `git status`! Only `.gitignore` should appear.

---

## Step 2: Write a Proper `README.md`

Update `README.md` to include the 4 essential sections every industry repo has:

```markdown
# DCC Git Lab 1

A hands-on repository created during **The Developer Protocol** session at Bennett University.

## Tech Stack
- Git & GitHub (SSH Authentication)

## Setup Instructions
1. Clone the repo: `git clone git@github.com:YOUR_USERNAME/dcc-git-lab1.git`
2. Navigate into the folder: `cd dcc-git-lab1`

## Author
- Your Name
```

Commit both files:
```bash
git add .gitignore README.md
git commit -m "docs: add .gitignore and structured README"
```

---

## Step 3: Push Branch & Open a Pull Request

1. Push your branch to GitHub:
   ```bash
   git push -u origin docs/project-setup
   ```
2. Open your repository on GitHub in your browser.
3. Click the **"Compare & pull request"** banner.
4. Fill in:
   - **Title:** `docs: add .gitignore and structured README`
   - **Description:** Explain *what* you added and *why* `.env` is ignored.
5. Click **Create pull request**, review your own **Files changed** tab, and click **Merge pull request** → **Delete branch**.
6. Sync your local `main` branch:
   ```bash
   git switch main
   git pull origin main
   git branch -d docs/project-setup
   ```
