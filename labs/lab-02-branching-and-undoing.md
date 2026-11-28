# Lab 02: Branching, History Graph & Undoing Mistakes

**Goal:** Practice creating feature branches, visualizing your commit graph, and safely undoing mistakes in all 3 zones.

---

## Part A: Work on a Feature Branch

Inside your `dcc-git-lab1` folder from Lab 01:

1. Create and switch to a new branch:
   ```bash
   git switch -c feat/about-me
   ```
2. Create a file `about.txt` with your name, branch, and one goal for this semester:
   ```bash
   echo "Name: Your Name" > about.txt
   echo "Goal: Master Git without AI crutches" >> about.txt
   git add about.txt
   git commit -m "feat: add about.txt profile"
   ```
3. Switch back to `main` and check if `about.txt` exists there:
   ```bash
   git switch main
   ls
   ```
   Notice `about.txt` disappears — it safely lives on `feat/about-me`!

4. Make a small update on `main` (simulating parallel work):
   ```bash
   echo "- Lab 02 in progress" >> README.md
   git add README.md
   git commit -m "docs: update README with lab progress"
   ```

5. Merge `feat/about-me` into `main` and inspect the graph:
   ```bash
   git merge feat/about-me
   git log --oneline --graph --all
   ```

6. Clean up the merged branch:
   ```bash
   git branch -d feat/about-me
   ```

---

## Part B: Practice Undoing Mistakes

### 1. Discard an uncommitted change (`git restore`)
```bash
echo "ACCIDENTAL GARBAGE" >> about.txt
git status
git restore about.txt
cat about.txt
```
The accidental line is gone!

### 2. Uncommit locally before pushing (`git reset --soft`)
```bash
echo "Draft note" >> about.txt
git add about.txt
git commit -m "wip: wrong commit message"
git reset --soft HEAD~1
git status
```
Notice your commit was undone, but `about.txt` is still staged and ready for a proper commit:
```bash
git commit -m "docs: add draft note to about.txt"
```

### 3. Undo a commit safely after pushing (`git revert`)
```bash
git push origin main
git revert HEAD --no-edit
git log --oneline -n 3
git push origin main
```
Instead of rewriting shared history, `git revert` created a clean new commit that reverses the change.
