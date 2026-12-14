<a href="https://empryo.com">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="screenshots/empryo-banner-light.svg">
    <img src="screenshots/empryo-banner-dark.svg" width="840" alt="PStack, made for Empryo: the Empryo mote floats above the PStack tab">
  </picture>
</a>

# PStack for Empryo

Browse your installed pstack skills and custom agents in [Empryo](https://empryo.com), and switch the current tab to the `poteto` profile.

New to Empryo? It is an AI coding harness for desktop and terminal that maps your projects, edits code by name and checks its own work. [Download it](https://empryo.com/download) or [read the docs](https://empryo.com/docs).

The morph is a catalog. It does not install skills, agents or profiles. See the [pstack plugin](https://github.com/edheltzel/pstack-plugin) for the skills and agents. Set up a profile named `poteto` before using the profile shortcuts.

## Install

In Empryo, install a morph from GitHub with:

```
edheltzel/empryo-pstack/pstack.json
```

Or open the Morphs panel and paste this repo's [pstack.json](pstack.json) link.

## Features

Click **PStack** in the title bar to open the workspace tab.

- **Principles**, **Verification** and **Other skills** group skills by name. Each entry shows a short description.
- **Agents and profiles** lists custom agents, including ones outside pstack.
- **Use poteto** sends `/profile poteto` for this tab. **Copy slash command** copies it instead.
- **Copy CLI command** copies `empryo --profile poteto` to run in your terminal.

## How it works

Every two minutes, the morph reads up to 200 installed skills and 60 custom agents from Empryo. The counts come from those feeds, not just the entries in the pstack groups.

| Skill name pattern | Tab |
|---|---|
| `ps-principle` | Principles |
| `ps-create` or `ps-maintain` | Verification |
| Other `ps-` matches | Other skills |

## Uninstall

Remove **PStack** from the Morphs panel. Your skills, custom agents and profiles stay installed.

## Release

Start with a clean checkout of the reviewed commit and a configured Git identity. Run `fish publish.fish` or `sh publish.sh` for the first public release. Both use Git and the GitHub CLI (`gh`) signed in as `edheltzel`. They publish the reviewed commit as `master` in a new public repo and tag it `v1.0.0`. They do not read your live settings.

If the repo was created but publishing stopped, fix the error and rerun the same command with `--resume`. The public repo must be empty or contain only the matching `master` and `v1.0.0` refs.

## License

MIT. See [LICENSE](LICENSE).
