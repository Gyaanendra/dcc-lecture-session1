# Lab 03: Merge Conflict Simulator

**Goal:** Intentionally trigger a real merge conflict using `labs/starter-project/` and resolve it manually without any AI tool.

---

## Setup

Copy `labs/starter-project/` to a fresh practice folder outside this repo (for example, on your Desktop or in `~/practice-conflict`):

```bash
cp -r labs/starter-project ~/practice-conflict
cd ~/practice-conflict
git init
git add .
git commit -m "chore: initial starter project"
```

---

## Step 1: Edit Line 3 on Branch A (`feat/hero-title`)

```bash
git switch -c feat/hero-title
```

Open `profile.txt` and change **Line 3** (`Role: Student`) to:
```text
Role: Full-Stack Developer
```

Commit it:
```bash
git add profile.txt
git commit -m "feat: update role to Full-Stack Developer"
```

---

## Step 2: Edit the Same Line on `main`

Switch back to `main`:
```bash
git switch main
```

Open `profile.txt` and change **Line 3** (`Role: Student`) to:
```text
Role: Open Source Contributor
```

Commit it:
```bash
git add profile.txt
git commit -m "docs: update role to Open Source Contributor"
```

---

## Step 3: Trigger & Resolve the Conflict

Run:
```bash
git merge feat/hero-title
```

Git will pause and print:
`CONFLICT (content): Merge conflict in profile.txt`

1. Run `git status` to see `both modified: profile.txt`.
2. Open `profile.txt`. You will see:
   ```text
   <<<<<<< HEAD
   Role: Open Source Contributor
   =======
   Role: Full-Stack Developer
   >>>>>>> feat/hero-title
   ```
3. **Resolve it manually:** Decide what the final line should be (e.g., `Role: Full-Stack Developer & Open Source Contributor`), and **delete** the `<<<<<<<`, `=======`, and `>>>>>>>` marker lines.
4. Stage and complete the merge commit:
   ```bash
   git add profile.txt
   git commit -m "merge: combine role titles from feat/hero-title"
   ```
5. Verify with:
   ```bash
   git log --oneline --graph
   ```
