# Git & GitHub Quick Cheat Sheet — The Developer Protocol (DCC)

## 1. Setup & Config
| Command | What it does |
| :--- | :--- |
| `git --version` | Check installed Git version |
| `git config --global user.name "Name"` | Set your commit author name |
| `git config --global user.email "email"` | Set your commit email (match GitHub!) |
| `git config --global init.defaultBranch main` | Set default branch to `main` |
| `ssh-keygen -t ed25519 -C "email"` | Generate SSH key for GitHub |
| `ssh -T git@github.com` | Test SSH connection to GitHub |

## 2. Daily Workflow
| Command | What it does |
| :--- | :--- |
| `git init` | Initialize a new local Git repo |
| `git clone <url>` | Download a remote repo to your laptop |
| `git status` | Check modified, staged, and untracked files |
| `git add <file>` / `git add .` | Stage file(s) for the next commit |
| `git commit -m "feat: message"` | Save staged changes as a snapshot |
| `git remote add origin <url>` | Link local repo to GitHub |
| `git push -u origin main` | Push commits & set upstream tracking |
| `git pull origin main` | Fetch & merge latest changes from GitHub |

## 3. Branching: `branch` vs `checkout` vs `switch`
| Command | What it does |
| :--- | :--- |
| `git branch` / `git branch -a` | List local / all branches |
| `git branch <name>` | Create branch (stays on current branch) |
| `git branch -d <name>` | Delete a merged branch |
| `git switch <name>` | **Modern:** Switch to existing branch |
| `git switch -c <name>` | **Modern:** Create (`-c`) & switch to new branch |
| `git checkout <name>` | **Legacy:** Switch branch (or restore files) |
| `git checkout -b <name>` | **Legacy:** Create (`-b`) & switch to new branch |
| `git merge <name>` | Merge `<name>` into current branch |

## 4. Inspect & Undo
| Command | What it does |
| :--- | :--- |
| `git log --oneline --graph --all` | Visual commit history in terminal |
| `git diff` | See unstaged line-by-line changes |
| `git restore <file>` | Discard uncommitted edits in working tree |
| `git restore --staged <file>` | Unstage a file (keeps your edits) |
| `git reset --soft HEAD~1` | Undo last local commit (keeps changes staged) |
| `git revert <hash>` | Safely undo a pushed commit with a new commit |
