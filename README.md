# Muna Samal — Portfolio

A responsive personal portfolio built with React, Vite, and Tailwind CSS. Public repositories are loaded from the GitHub REST API without credentials.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Local development

```sh
npm install
npm run dev
```

Vite prints the local development URL after startup.

## Production build

```sh
npm run build
npm run preview
```

## Editing profile content

Update `src/config/profile.js` to edit the name, introduction, interests, education, technologies, projects, or GitHub username. Add a resume URL or certification details only when you have information to publish.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the site on pushes to `main`. For a repository named `muna_portfolio`, Vite uses `/muna_portfolio/` as the asset base during the workflow build. Enable **GitHub Actions** as the Pages build and deployment source in the repository’s Pages settings.

No API tokens or credentials are required.
