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

Click the **PStack** icon in the title bar to open the workspace tab. The icon is the theme's yellow while the `poteto` profile is on, and muted like the other title-bar icons when it is off. The color needs the Empryo desktop app.

- **Principles**, **Verification** and **Other skills** group skills by name. Each entry shows a short description.
- **Agents and profiles** lists custom agents, including ones outside pstack.
- **Use poteto** sends `/profile poteto` for this tab. **Copy slash command** copies it instead.
- **Copy CLI command** copies `empryo --profile poteto` to run in your terminal.

## How it works

Every two minutes, the morph reads up to 400 installed skills and 60 custom agents from Empryo. The counts are labelled installed skills and custom agents because they include everything installed, not just the entries in the pstack groups. Every 30 seconds it reads your profiles to see whether the profile named exactly `poteto` is on.

| Skill name pattern | Tab |
|---|---|
| `ps-principle` | Principles |
| `ps-create` or `ps-maintain` | Verification |
| Other `ps-` matches | Other skills |

## Uninstall

Remove **PStack** from the Morphs panel. Your skills, custom agents and profiles stay installed.

## Release

The latest release is [v1.0.1](https://github.com/edheltzel/empryo-pstack/releases/tag/v1.0.1): the title-bar icon opens the PStack page instead of dragging the window. See [all releases](https://github.com/edheltzel/empryo-pstack/releases).

`pstack.json` is a copy of [`empryo/pstack.morph.json`](https://github.com/edheltzel/pstack-plugin/blob/master/empryo/pstack.morph.json) in the pstack plugin. Change the morph there first, then copy it here.

To cut a release, merge the change to `master`, then tag that commit and create the release on it:

```
git tag -a vX.Y.Z <sha> -m vX.Y.Z
git push origin refs/tags/vX.Y.Z
gh release create vX.Y.Z --target <sha>
```

### First publish

`fish publish.fish` and `sh publish.sh` were for the first public release only. Both use Git and the GitHub CLI (`gh`) signed in as `edheltzel`. They publish the reviewed commit as `master` in a new public repo and tag it `v1.0.0`. They do not read your live settings. If publishing stopped after the repo was created, fix the error and rerun the same command with `--resume`.

## License

MIT. See [LICENSE](LICENSE).
