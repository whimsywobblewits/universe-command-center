# Universe Mode Command Center
Static booking hub for WWE 2K26 Universe Mode. No build step. Fan project, not affiliated with WWE or 2K.

## Run it
Open `index.html`, or run `python3 -m http.server` and visit http://localhost:8000.

## Deploy (GitHub CLI)
From the folder holding these files:

    git init -b main
    git add index.html styles.css app.js apple-touch-icon.png icon-192.png icon-512.png manifest.webmanifest README.md
    git commit -m "Universe Command Center"
    gh auth login
    gh repo create universe-command-center --public --source=. --push
    gh api -X POST "repos/{owner}/{repo}/pages" -f "source[branch]=main" -f "source[path]=/"

Without the CLI: create a repo on github.com, upload all the files, then Settings > Pages > Deploy from a branch > main / root.

Your site: https://YOUR-USERNAME.github.io/universe-command-center/

## Your data
Everything is saved in this browser's localStorage. Use Settings > Export JSON to back up or move devices.
An optional API key is stored unencrypted in localStorage and never exported. Other sites on your github.io domain share that storage, so only add a key if you trust them all.
