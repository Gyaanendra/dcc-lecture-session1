# Practice Labs — The Developer Protocol (Session 1)

**Rule for today:** Do **not** use AI tools (ChatGPT, Copilot, Cursor, etc.) to generate or run your Git commands. Type every command yourself and read what Git prints!

---

## Prerequisites Checklist

1. **Git installed:** Run `git --version` in Git Bash (Windows) or Terminal (Mac/Linux).
2. **GitHub account:** Signed in at [github.com](https://github.com) with 2FA enabled.
3. **Code editor:** VS Code (or any text editor).

---

## Labs Index

| Lab | Topic | Estimated Time |
| :--- | :--- | :--- |
| [Lab 01](lab-01-manual-setup-and-first-repo.md) | Manual Git Config, SSH Key Setup & First Push | 15 mins |
| [Lab 02](lab-02-branching-and-undoing.md) | Feature Branching, History Graph & Undoing Mistakes | 15 mins |
| [Lab 03](lab-03-merge-conflict-simulator.md) | Merge Conflict Simulator (with `starter-project/`) | 15 mins |
| [Lab 04](lab-04-github-pr-and-documentation.md) | Pull Requests, `.gitignore`, and `README.md` Planning | 15 mins |

---

## Quick Git Cheat Sheet

```bash
git status                    # Check what zone your files are in
git add <file>                # Stage a specific file
git commit -m "feat: ..."     # Save a snapshot to local repo
git log --oneline --graph     # View commit history visually
git switch -c <branch>        # Create and switch to a new branch
git switch main               # Switch back to main
git merge <branch>            # Merge <branch> into current branch
git push -u origin <branch>   # Push branch to GitHub
git pull origin main          # Fetch & merge latest changes from GitHub
```
