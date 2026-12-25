# Sahan Hiddalarachchi: Personal Trainer & Actor website

A one-page portfolio site built with **Next.js** (App Router). It has:

- Dark and light mode. It follows the visitor's device setting, and the sun/moon button switches it. The choice is remembered.
- A contact form that emails enquiries to you, using **Web3Forms**. It works on static hosting such as Netlify.
- Automatic deployment to **Netlify** whenever changes are merged into `main`, with a preview link for every pull request.
- An ideas form and a monthly check-in, so Sahan's requests land on a GitHub Projects board (section 7).
- Smooth animations: the top section rises in, sections fade up as you scroll, numbers count up, and cards lift on hover. All of it switches off for visitors whose device is set to reduce motion.
- A layout that works on phones, tablets and desktops, with a menu button on smaller screens.
- Every piece of text in one file, so it's easy to edit.

> All content is sample data. Replace it before going live (see step 2).

---

## 1. Local setup (run it on your computer)

These steps work on Windows and Mac. Where a command differs, both are given.

### Install the tools (one time)

1. **Node.js:** download the **LTS** version from https://nodejs.org and install it with the default options. This runs the website on your computer.
2. **Git:** download it from https://git-scm.com and install it with the defaults. This sends your code to GitHub. Macs often have it already: run `git --version` in Terminal to check.
3. **VS Code (recommended):** download it from https://code.visualstudio.com. It's a free editor for changing the files.

Check they're installed. On Windows, open **PowerShell**; on a Mac, open **Terminal**. Then run:

```bash
node -v
npm -v
git --version
```

Each one should print a version number. If one says "not recognised", restart your computer and try again.

Then tell Git who you are (one time):

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

### Open, install and run

1. Unzip the project somewhere easy to find, such as `Documents`.
2. In VS Code, choose **File → Open Folder** and select the `sahan-portfolio` folder.
3. Open a terminal inside VS Code with **Terminal → New Terminal**. It starts in the project folder.
4. Run:

```bash
npm install
npm run dev
```

`npm install` downloads the project's packages; you only need it once, or again after the packages change. Then open **http://localhost:3000**. The site updates as you edit: change a price in `data/site.ts`, save, and the browser changes straight away. Press **Ctrl + C** in the terminal to stop it.

### Test the contact form (optional)

1. Get a free key from https://web3forms.com.
2. Make your own settings file:
   - Windows: `copy .env.example .env.local`
   - Mac: `cp .env.example .env.local`
3. Open `.env.local`, paste the key after `NEXT_PUBLIC_WEB3FORMS_KEY=`, and save.
4. Stop the site with Ctrl + C, run `npm run dev` again, and send yourself a test message.

`.env.local` is never uploaded to GitHub, because the project's `.gitignore` already excludes it.

### Check the final build before pushing

This builds the site the same way Netlify does, so you can catch errors before they go live:

```bash
npm run build
npx serve out
```

Open the address it prints, usually http://localhost:3000. If `npm run build` shows a red error, fix it before pushing.

### Your everyday routine

After the first upload (section 3), each change goes like this:

```bash
git checkout -b update-prices      # start a branch for the change
npm run dev                        # edit and preview
git add .
git commit -m "Update 1:1 price to £65"
git push -u origin update-prices
```

Then on GitHub, open a **pull request**. Write `Closes #12` if it's for one of Sahan's ideas, and merge it. The site redeploys by itself. Then get your computer back in step:

```bash
git checkout main
git pull
```

### If something goes wrong

- **"npm is not recognised":** close and reopen the terminal, or restart the computer after installing Node.
- **"Port 3000 is in use":** the site is already running in another terminal. Stop it there, or open the other address it suggests, such as localhost:3001.
- **On Windows, "running scripts is disabled":** run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` in PowerShell once, then try again.
- **On a Mac, `git push` asks for a password:** install the GitHub CLI (`brew install gh`), run `gh auth login`, and push again. Or use **GitHub Desktop** (https://desktop.github.com), which does the same with buttons.
- **Odd errors after unzipping a new version:** delete the `node_modules` and `.next` folders, then run `npm install` again.

## 2. Replace the sample content

| What | Where |
|---|---|
| Name, prices, credits, reviews, email, phone, social links | `data/site.ts` |
| Business logo | Put it in `public/images/` (e.g. `logo.png`), then set `logo` in `data/site.ts`. A light version for dark mode and a dark version for light mode looks best; one file works too. Leave empty to show the name as text. |
| Browser tab icon | Save a square version of the logo as `app/icon.png` (at least 512×512 px). |
| Photos | Put images in `public/images/` (e.g. `hero.jpg`), then set `src: "/images/hero.jpg"` in `data/site.ts` |
| Showreel video | `showreelEmbedUrl` in `data/site.ts`. Use a YouTube **embed** link: `https://www.youtube.com/embed/VIDEO_ID` |
| Brand colour | `--accent` in `app/globals.css` (one value for dark mode, one for light mode) |
| Page title for Google | `seoDescription` and `url` in `data/site.ts` |

Good photo sizes: hero portrait about 1200×1500 px, headshot about 1000×1250 px, training photo about 1500×1000 px. JPG files under about 500 KB each are fine.

⚠️ Only publish **real** reviews from real clients. The sample ones are there to show the layout.

## 3. Put the code on GitHub

1. Make a free account at https://github.com.
2. In your organisation, create a new repository, e.g. `sahan-portfolio`. It can be public or private.
3. Make sure it's **empty** (no README). Then, in the project folder, run:

```bash
git init
git add .
git commit -m "First version"
git branch -M main
git remote add origin https://github.com/YOUR-ORG/sahan-portfolio.git
git push -u origin main
```

The first push opens a browser window to sign in to GitHub. Then connect the repository to Netlify (step 4). (Or use GitHub Desktop if you prefer clicking to typing.)

## 4. Deploy to Netlify (automatic on every merge to main)

Netlify builds and publishes the site whenever code lands on `main`, from a direct push or a merged pull request. The build settings are already in `netlify.toml`, so you don't need to type any in.

### One-time setup

1. Sign up at https://app.netlify.com with your **GitHub** account.
2. Click **Add new site → Import an existing project → GitHub**.
3. Allow Netlify to access your organisation. If GitHub asks, choose **Only select repositories** and pick `sahan-portfolio`. If you aren't an organisation owner, an owner may need to approve the request.
4. Pick the `sahan-portfolio` repository. Netlify reads `netlify.toml`, so the build command (`npm run build`) and publish directory (`out`) fill in by themselves. Check them and leave them as they are.
5. Under **Environment variables**, click **Add environment variable**. Key: `NEXT_PUBLIC_WEB3FORMS_KEY`. Value: your Web3Forms key (see step 5 of this guide). You can also add it later.
6. Click **Deploy**. After about 1 to 2 minutes, you get a live link like `random-name-123.netlify.app`.
7. Rename it: go to **Site configuration → Change site name**, e.g. `sahan-hiddalarachchi`. The link becomes `sahan-hiddalarachchi.netlify.app`.

The repository can be **public or private**: Netlify works with both.

### Previews before going live

When you open a pull request, Netlify builds a **Deploy Preview**: a private test link to the changed site. The link appears in the pull request on GitHub. Check it, then merge to put the change live.

### Recommended: protect main

To make sure only reviewed code goes live, go to **Settings → Rules → Rulesets** (or **Branches**) on GitHub and require a pull request before merging into `main`.

### If a deploy fails

In Netlify, open **Deploys**, click the failed deploy and read the log. The most common causes:

- a typo in `data/site.ts`, such as a missing quote or comma; run `npm run build` on your computer to find it
- the environment variable name is spelled wrong

## 5. Connect the contact form (Web3Forms)

The site is static, so it has no server code to send email. The form sends enquiries through **Web3Forms** (https://web3forms.com), a form-to-email service with a free plan for low volumes.

1. Go to web3forms.com and enter the email address that should **receive** enquiries (Sahan's inbox). You'll receive an **access key** by email.
2. In Netlify, go to **Site configuration → Environment variables → Add a variable**. Key: `NEXT_PUBLIC_WEB3FORMS_KEY`, value: the key.
3. Redeploy so the key is built in: **Deploys → Trigger deploy → Deploy site**.
4. Send a test message from the live site and check the inbox, including the spam folder the first time.

The key is designed to be public. It can only send to the inbox it was created for, so it's fine for it to be in the website code. To test the form locally, copy `.env.example` to `.env.local`, add the key, and restart `npm run dev`.

The form includes basic spam protection: a hidden field that bots fill in and people don't.

## 6. Use your own domain (e.g. sahanpt.co.uk)

1. Buy a domain from a registrar such as Namecheap, Cloudflare, Porkbun or 123-reg.
2. In Netlify, go to **Domain management → Add a domain**, enter it, and follow the steps.
3. Netlify offers two ways to connect it. Either is fine:
   - **Netlify DNS (simplest):** at the registrar, change the domain's **nameservers** to the four Netlify shows you. Netlify then sets up every record for you.
   - **Keep DNS at your registrar:** add the records Netlify shows you there, usually an `A` record for the root domain and a `CNAME` for `www`.
4. HTTPS is set up automatically once the domain connects. That can take from a few minutes up to a day.
5. Update `url` in `data/site.ts` to the new address and push the change.

For a professional inbox like `hello@sahanpt.co.uk`, use Google Workspace, Microsoft 365 or Zoho Mail. If you use Netlify DNS, add that provider's email records in Netlify's DNS settings.

## 7. Collect Sahan's ideas on a project board

How it works:

- **Any time:** Sahan fills in a short **"💡 Website idea or change"** form. It has dropdowns, a text box and drag-and-drop for photos.
- **Every month:** on the first Monday, a **check-in** is opened automatically and assigned to him. GitHub emails him, and he replies "All good" or lists changes.
- **Both** land on a **GitHub Projects board**, where you move cards through Inbox → Planned → In progress → Done.
- When you merge a pull request that says `Closes #12`, the card moves to **Done** and the site redeploys automatically.

### One-time setup (about 15 minutes)

1. **Sahan's account:** he signs up free at https://github.com and sends you his username.
2. **Give him access:** in the repo, go to **Settings → Collaborators and teams → Add people**, enter his username and choose the **Triage** role. Triage lets him open and comment on issues, but not change code.
3. **Tell the check-in who to assign:** go to **Settings → Secrets and variables → Actions → Variables → New repository variable**. Name: `SAHAN_GITHUB_USERNAME`, value: his username.
4. **Run the check-in once:** go to **Actions → Monthly website check-in → Run workflow**. This creates the `idea` and `checkin` labels and opens the first check-in.
5. **Create the board:** on your organisation's page, go to **Projects → New project → Board**. Name it e.g. "Sahan website".
   - Rename the Status columns to **Inbox, Planned, In progress, Done**.
6. **Auto-add new items:** in the project, open **⋯ → Workflows**.
   - **Auto-add to project:** choose this repository, set the filter to `is:issue`, and turn it on. GitHub Free allows one auto-add workflow, which is all this needs.
   - **Item added to project:** set Status to **Inbox**.
   - **Item closed:** set Status to **Done**. This is usually on by default.
7. **Link and share:** in the repo, open the **Projects** tab and link the project. In the project's **Settings → Manage access**, add Sahan with **Read** access so he can watch progress.
8. **Give Sahan his shortcut link** to save on his phone's home screen:
   `https://github.com/YOUR-ORG/sahan-portfolio/issues/new?template=website-idea.yml`
   The free **GitHub Mobile** app also shows him the monthly check-ins as notifications.

Only open items created **after** step 6 are added automatically. Add any older ones with **+ Add item** on the board.

### Your routine

1. Once a week, look at the **Inbox** column. Move ideas to **Planned**, or close the ones you won't do with a short reply.
2. Make the change on a branch and open a pull request. Write `Closes #<issue number>` in its description.
3. Merge it. The issue closes, the card moves to **Done**, and the site redeploys automatically.

---

## Project structure

```
app/
  layout.tsx            fonts, page title, theme set-up (no flash)
  page.tsx              all the page sections
  globals.css           styles + dark/light colour themes
components/
  ThemeToggle.tsx       sun/moon button
  ContactForm.tsx       form that sends enquiries via Web3Forms
  RevealObserver.tsx    fades sections in as you scroll
  CountUp.tsx           counts the numbers strip up
  MobileMenu.tsx        menu button and panel on phones and small tablets
lib/asset.ts            adds an optional base path to photo links
netlify.toml            Netlify build settings and headers
.github/workflows/
  monthly-checkin.yml   opens a monthly check-in issue for Sahan
.github/ISSUE_TEMPLATE/
  website-idea.yml      the "Website idea or change" form
data/
  site.ts               ← ALL TEXT CONTENT (edit this)
public/images/          ← put photos here
```
