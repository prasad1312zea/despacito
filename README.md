# BMI Calculator — Deploying your site

This is a small static site (HTML/CSS/JS) for a fancy BMI calculator with animated diet plans and charts.

This repository is ready to be published as a website. Below are easy options to get a proper website URL (online hosting) like any other site.

## Option A — GitHub Pages (recommended for a free simple site)

1. Create a GitHub repository and push this project to it. Example:

```bash
cd /Users/prasad/Desktop/despacito
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

2. The workflow in `.github/workflows/deploy.yml` will run on pushes to `main` and publish the site to the `gh-pages` branch. After the workflow completes, your site will be available at:

```
https://<your-username>.github.io/<repo-name>/
```

Notes:
- If you want to use a custom domain, add a `CNAME` file with your domain and set the domain DNS to point to GitHub Pages. See GitHub Pages docs for details.

## Option B — Netlify (drag & drop or continuous deploy)

1. You can drag and drop the project folder into Netlify's Sites -> New site -> Deploy manually.
2. Or connect your GitHub repo and set build settings (there is no build command; set publish directory to `/`).

Netlify provides a free custom subdomain like `friendly-name.netlify.app`.

## Option C — Vercel (easy GitHub integration)

1. Create a Vercel account and import the GitHub repository.
2. Select the root as the project and deploy (no build step required).

Vercel also provides a free subdomain like `project-name.vercel.app`.

## GitHub Actions workflow

The repository includes `.github/workflows/deploy.yml` which automatically publishes the site to GitHub Pages on every push to `main`. You don't need any extra token — the workflow uses the built-in `GITHUB_TOKEN`.

## Next steps I can do for you

- Create the GitHub repository and push the code (if you give me access or do it locally and tell me the repo URL I can help finish setup).
- Add a `CNAME` file and DNS instructions if you have a custom domain.
- Add an automated preview branch or a staging environment on Netlify/Vercel.

If you want, tell me the GitHub repo URL once you push and I'll verify the workflow and confirm the final site link.
