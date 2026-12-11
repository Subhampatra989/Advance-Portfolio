# Updating portfolio projects

Open `src/App.jsx` and edit the `projects` array near the top of the file.

For each project, set:
- `name`, `description`, `type`, `stack`, `mark`, `tone`, and `status`
- `github` to its GitHub repository URL (or an empty string if private/not available)
- `live` to its deployed Vercel URL (or an empty string if not deployed)

Example:

```js
{
  number: '05',
  name: 'My New Project',
  type: 'Full-stack · Web application',
  description: 'A short, accurate description of what it does.',
  stack: ['React', 'Node.js', 'MongoDB'],
  mark: 'NP',
  tone: 'blue',
  status: 'Live',
  github: 'https://github.com/your-username/repository',
  live: 'https://your-project.vercel.app',
}
```

The Featured Projects section shows the first four projects. The **View more projects** button expands the shelf. Move additional project objects into the `projects` array and remove the sample `extraProjects` placeholder when you add real projects.

Only add live URLs for projects that are actually deployed and publicly accessible. The current `live` values are intentionally empty because no Vercel deployment URLs were provided.
