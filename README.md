# Muhammad Ali Haider — Personal Academic & Engineering Website

**Live Website:** [https://engineeralihaider751.github.io/](https://engineeralihaider751.github.io/)

This Jekyll / AcademicPages site is built from the [zeynepduygutekler.github.io](https://github.com/zeynepduygutekler/zeynepduygutekler.github.io) template and populated with Muhammad Ali Haider's academic, research, and professional CV.

## Deploying to GitHub Pages

1. Create a GitHub repository named `<your-github-username>.github.io`.
2. Update `_config.yml`:
   - Set `url:` to `https://<your-github-username>.github.io`
   - Set `repository:` to `"<your-github-username>/<your-github-username>.github.io"`
   - Optionally fill in `author.email`, `author.github`, `author.googlescholar`, or `author.orcid`
3. Replace `images/profile-avatar.svg` with a personal headshot (e.g., `images/profile.jpg`) and update `author.avatar:` in `_config.yml`.
4. Push the contents of this folder to the `main` branch of `<your-github-username>.github.io`. GitHub Pages will automatically build and publish the site.

## Local Preview (Optional)

If Ruby and Bundler are installed:

```bash
bundle install
bundle exec jekyll serve --config _config.yml,_config.dev.yml
```
