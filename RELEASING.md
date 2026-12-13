# Releasing the npm packages

## rk86 (terminal emulator)

The terminal emulator (`packages/rk86`) is published to npm as
[rk86](https://www.npmjs.com/package/rk86) by the **publish rk86** workflow
(`.github/workflows/publish-rk86.yml`), with npm trusted publishing and a
provenance statement. No npm token is involved. Replace `X.Y.Z` with the
new version.

### 1. Prepare the release

On a branch:

1. `just terminal-bump` (sets the next patch version in
   `packages/rk86/package.json`), or edit the version by hand.
2. `just terminal-build` to refresh the committed bundle
   `packages/rk86/rk86.js`, and `just test-js`.
3. Commit as `release(cli): X.Y.Z`, open a pull request and merge it once
   CI passes.

### 2. Tag

From a clean `master` that matches `origin/master`:

```sh
git checkout master && git pull --ff-only
just terminal-tag        # pushes rk86-vX.Y.Z
```

The tag starts the workflow:

1. `check` fails unless the tag is `rk86-v` plus the version in
   `packages/rk86/package.json` and the tagged commit is on `master`, then
   runs the unit tests.
2. `npm` builds the bundle from the tagged source and publishes it. A
   version that is already on npm counts as done, so a failed run can be
   re-run.

A version on npm cannot be replaced. To withdraw one, deprecate it
(`npm deprecate rk86@X.Y.Z "<reason>"`) and release a fixed version.

### If publishing fails

**E403 or E404 before uploading**: the trusted publisher on npmjs.com must
name repository `begoon/rk86-js`, workflow `publish-rk86.yml` and
environment `npm`. Check it with `npm trust list rk86`. Do not add an npm
token instead.

### One-time setup

1. The GitHub environment `npm` exists in this repository. Add required
   reviewers to it to gate publishing.
2. Add the trusted publisher (needs `npm login` and your one-time
   password):

   ```sh
   npm trust github rk86 --file publish-rk86.yml \
     --repository begoon/rk86-js --environment npm --allow-publish
   ```

3. Optionally, set the package on npmjs.com to disallow publishing with
   tokens.

## radio86-emulator (web component)

The web component (`packages/radio86-emulator`) is published to npm as
[radio86-emulator](https://www.npmjs.com/package/radio86-emulator) by the
**publish radio86-emulator** workflow
(`.github/workflows/publish-radio86-emulator.yml`) the same way: trusted
publishing, provenance, no npm token. The bundle
`packages/radio86-emulator/radio86-emulator.js` is not committed; the
workflow builds it from the tagged source with `just component-build`. It
is the same build as `static/radio86-emulator.js`, which rk86.ru/web runs.

1. On a branch: `just component-bump` (next patch version in
   `packages/radio86-emulator/package.json`), or edit the version by hand.
   Commit as `release(component): X.Y.Z`, open a pull request and merge it
   once CI passes.
2. From a clean `master` that matches `origin/master`:

   ```sh
   git checkout master && git pull --ff-only
   just component-tag       # pushes radio86-emulator-vX.Y.Z
   ```

The workflow checks that the tag matches the version and is on `master`,
runs the unit tests, then builds and publishes. Re-running it for a
version already on npm is a no-op.

One-time setup (the `npm` environment is shared with rk86):

```sh
npm trust github radio86-emulator --file publish-radio86-emulator.yml \
  --repository begoon/rk86-js --environment npm --allow-publish
```

Check it with `npm trust list radio86-emulator`.
