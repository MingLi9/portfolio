# Ming Li Janssen - Portfolio

Personal portfolio website built with React and Vite. It introduces me and my work, and includes project showcases and a hobbies photo gallery.

## What's inside

- **About** - introduction, downloadable resume, and social links.
- **Projects** - selected software, hardware, and web projects.
- **Hobbies** - a responsive photo gallery.

## Tech stack

- React 18 and React Router
- Vite
- Tailwind CSS
- Framer Motion
- React Icons
- React Responsive Masonry

## Run locally

You’ll need Node.js 20 and npm.

```sh
git clone https://github.com/MingLi9/portfolio.git
cd portfolio
npm ci
npm run dev
```

Vite prints the local development URL in the terminal (usually <http://localhost:5173>).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |

## CI/CD and deployment

GitHub Actions runs on pushes and pull requests targeting `main` or `dev`. The lint and build jobs can run independently; deployment waits for both to succeed. The build output is then deployed to STRATO over SFTP.

The deployment workflow requires these GitHub Actions secrets: `SFTP_HOST`, `SFTP_USERNAME`, `SFTP_PASSWORD`, `SFTP_PORT`, and `SFTP_TARGET_DIR`.

## Contact

Find me on [GitHub](https://github.com/MingLi9) or through the social links on the portfolio.
