# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [v3.0.0](https://github.com/ljharb/safe-publish-latest/compare/v2.1.0...v3.0.0) - 2026-12-13

### Commits

- [Refactor] replace `yargs` with `pargs` [`84565ed`](https://github.com/ljharb/safe-publish-latest/commit/84565ede43451f6f70e3966660d3c1bc2f08085a)
- [Tests] increase coverage [`42f548d`](https://github.com/ljharb/safe-publish-latest/commit/42f548d6a65773865f5f9fefff6501324ec43a97)
- [Breaking] require `node` `^22.20 || ^24.10 || &gt;= 25` [`215d27e`](https://github.com/ljharb/safe-publish-latest/commit/215d27e6a5e27fb96622a1f7d1aff031ab960e32)
- [Tests] switch from nyc to c8 [`b9448fa`](https://github.com/ljharb/safe-publish-latest/commit/b9448fa29828048f9903f0623e007512429bf5b0)

## [v2.1.0](https://github.com/ljharb/safe-publish-latest/compare/v2.0.2...v2.1.0) - 2026-12-13

### Commits

- [New] add types [`f07f524`](https://github.com/ljharb/safe-publish-latest/commit/f07f524690d50cb9fe8ca1fc82a35a22dc07f79a)

## [v2.0.2](https://github.com/ljharb/safe-publish-latest/compare/v2.0.1...v2.0.2) - 2026-12-13

### Commits

- [Fix] reject when publishing an earlier or prerelease version as "latest" [`a1a3dfb`](https://github.com/ljharb/safe-publish-latest/commit/a1a3dfb23ef9dbe5c26ed6e2d548cb954f0667c3)
- [Tests] `testError`: fail when the promise resolves [`daf983e`](https://github.com/ljharb/safe-publish-latest/commit/daf983e1cafc45e9ac90b471c549032a0f486f5f)

## [v2.0.1](https://github.com/ljharb/safe-publish-latest/compare/v2.0.0...v2.0.1) - 2026-12-13

### Fixed

- [Fix] run checks under `npm stage publish` [`#39`](https://github.com/ljharb/safe-publish-latest/issues/39)

### Commits

- [actions] reuse common workflows [`911aa1d`](https://github.com/ljharb/safe-publish-latest/commit/911aa1d90833499023dcf05daa8dc665cfa4f9d9)
- [Dev Deps] update `eslint` [`ba44942`](https://github.com/ljharb/safe-publish-latest/commit/ba44942596dc3e34afcb54af71f140998a348cdd)
- [meta] use `npmignore` to autogenerate an npmignore file [`9a45dfe`](https://github.com/ljharb/safe-publish-latest/commit/9a45dfe3012525b73fe4f31b82b4695e38d3160f)
- [actions] update workflows [`1875ad7`](https://github.com/ljharb/safe-publish-latest/commit/1875ad797b890030fd7c7e0cf70bffdfd0e2d577)
- [Dev Deps] update `eslint`, `@ljharb/eslint-config`, `tape` [`5af344e`](https://github.com/ljharb/safe-publish-latest/commit/5af344ee87e0d65566ad70c7243c7994e35f1b9f)
- [Dev Deps] update `@ljharb/eslint-config`, `auto-changelog`, `eslint`, `npmignore`, `tape` [`928639d`](https://github.com/ljharb/safe-publish-latest/commit/928639dae81bf5dadd555b6f8e391d2a05ff2893)
- [Dev Deps] update `eslint`, `@ljharb/eslint-config`, `aud`, `auto-changelog`, `tape` [`9666e1c`](https://github.com/ljharb/safe-publish-latest/commit/9666e1ca248d622c7d648d51232d6bef2bdf4b54)
- [actions] update rebase action [`d8a48a4`](https://github.com/ljharb/safe-publish-latest/commit/d8a48a4e3ab419d0e27c14d0a0cf3ddcf088cf99)
- [Dev Deps] update `eslint`, `@ljharb/eslint-config`, `aud`, `tape` [`400a195`](https://github.com/ljharb/safe-publish-latest/commit/400a1951cc156b092b81203f9e78397b8f8ea442)
- [meta] npmignore some files [`c8c95d0`](https://github.com/ljharb/safe-publish-latest/commit/c8c95d0ca704ddf5cd504bdc6c1883a44907f5e2)
- [Deps] update `semver`, `yargs` [`2bc80f5`](https://github.com/ljharb/safe-publish-latest/commit/2bc80f558e403525be1c22f87688c8e705949c8e)
- [actions] set least-privilege `cache-mode` [`7c96c9e`](https://github.com/ljharb/safe-publish-latest/commit/7c96c9e36e9f5bdc408980b98d78371f8abc9e8c)
- [Deps] update `semver`, `yargs` [`017a0cf`](https://github.com/ljharb/safe-publish-latest/commit/017a0cf2daaecb2b44f19b75cca45baa79c15016)
- [meta] better `eccheck` command [`31bd07a`](https://github.com/ljharb/safe-publish-latest/commit/31bd07aa534342833e31422701f4b2988cd524c3)
- [Fix] detect E404 from npm 10+, which logs `npm error` instead of `npm ERR!` [`238ba90`](https://github.com/ljharb/safe-publish-latest/commit/238ba9010cafcb5da4eeccaf9392576f6d2c6e54)
- [meta] use `npm audit` instead of `aud` [`0f15f27`](https://github.com/ljharb/safe-publish-latest/commit/0f15f27d6a0f0a460831403e9dd4f50b189fc8c3)
- [Dev Deps] update `eslint` [`81f42d5`](https://github.com/ljharb/safe-publish-latest/commit/81f42d527b27d997671e52dff42eebe3eb7b0ef2)
- [readme] replace runkit CI badge with shields.io check-runs badge [`7c13c55`](https://github.com/ljharb/safe-publish-latest/commit/7c13c55483d862900bc47f76b437236d4d4cba03)
- [Deps] update `yargs` [`e067a61`](https://github.com/ljharb/safe-publish-latest/commit/e067a6100595ff1a1e38536f957b504f08fcf9d3)
- [Deps] update `yargs` [`f6d639f`](https://github.com/ljharb/safe-publish-latest/commit/f6d639f6b4f4c77f8d6f3b7019791aeffd6f09de)

## [v2.0.0](https://github.com/ljharb/safe-publish-latest/compare/v1.1.5...v2.0.0) - 2021-10-13

### Commits

- [Breaking] `getLatestError`: refactor to use Promises [`f44edd4`](https://github.com/ljharb/safe-publish-latest/commit/f44edd4a111254011ec475b2b5ccb6abc120c79e)
- [Breaking] drop node &lt; 12 [`3a8d144`](https://github.com/ljharb/safe-publish-latest/commit/3a8d144bb4f4f2cd3403c7884ce9833335a6b804)
- [meta] add `auto-changelog` [`189699b`](https://github.com/ljharb/safe-publish-latest/commit/189699b36381d6c3e9255b37ff7eccb75a72b779)
- [readme] remove travis badge; add github actions/codecov badges [`48455b3`](https://github.com/ljharb/safe-publish-latest/commit/48455b38ff733c679b379552746626449e2a5b94)
- [Breaking] add `exports` [`222b068`](https://github.com/ljharb/safe-publish-latest/commit/222b068b45e3c649979445b203e1417d74c744ef)
- [Breaking] `getLatestError`: remove unused `options` param [`a3f5337`](https://github.com/ljharb/safe-publish-latest/commit/a3f533705deb6f2f69535b43caf88279d121c0af)
- [meta] editorconfig: ignore more stuff in coverage [`72dfebb`](https://github.com/ljharb/safe-publish-latest/commit/72dfebb780db60747cca3435987a58d9708851bf)

<!-- auto-changelog-above -->

1.1.5 / 2021-10-13
==================
  * [Deps] update `yargs`, `in-publish`, `semver`
  * [meta] disable audits, due to npm 7 bug not yet fixed
  * [meta] use `prepublishOnly`, for npm 7+
  * [actions] update codecov uploader
  * [actions] use `node/install` instead of `node/run`; use `codecov` action
  * [actions] add "Allow Edits" workflow
  * [actions] switch Automatic Rebase workflow to `pull_request_target` event
  * [actions] add automatic rebasing / merge commit blocking
  * [Dev Deps] update `eslint`, `@ljharb/eslint-config`, `tape`; add `aud`
  * [Tests] move node 0.8 to optionals; npm 1 can no longer talk to the registry
  * [Tests] migrate tests to Github Actions
  * [Tests] only audit prod deps
  * [Tests] run `nyc` on all tests

1.1.4 / 2019-11-08
==================
  * Revert "[Fix] peg `hosted-git-info` to `~2.7` due to breaking change in 2.8"
  * [Deps] update `semver`
  * [meta] add `funding` field
  * [Dev Deps] update `eslint`, `@ljharb/eslint-config`
  * [Tests] use shared travis-ci configs

1.1.3 / 2019-08-11
==================
  * [Fix] peg `hosted-git-info` to `~2.7` due to breaking change in 2.8
  * [Dev Deps] update `eslint`, `@ljharb/eslint-config`, `tape`
  * [meta] create FUNDING.yml
  * [Deps] update `semver`
  * [Deps] update `semver`
  * [Dev Deps] update `eslint`, `@ljharb/eslint-config`, `tape`
  * [Tests] use `eclint` instead of `editorconfig-tools`
  * [Tests] use `npx aud` instead of `nsp` or `npm audit` with hoops
  * [Tests] up to `node` `v12.8`, `v11.15`, `v10.16`, `v6.17`

1.1.2 / 2018-08-06
==================
  * [Fix] ensure packages work on first publish (#11)
  * [Deps] update `semver`, `yargs`
  * [Deps] pin yargs to v7, since v8 drops node < 4 compat.
  * [Dev Deps] update `eslint`, `@ljharb/eslint-config`, `nsp`, `tape`
  * [Tests] up to `node` `v10.8`, `v9.11`, `v8.11`, `v6.14`, `v4.9`; use `nvm install-latest-npm`
  * [Tests] add `editorconfig-tools`

1.1.1 / 2016-10-09
==================
  * [Fix] Ensure `allVersions` is an array, when there’s only one
  * [Deps] update `yargs`
  * [Dev Deps] update `eslint`, `nsp`, `tape`
  * [Tests] up to `node` `v6.6`, `v4.5`; improve test matrix

1.1.0 / 2016-09-19
==================
  * [Fix] ensure that the npm loglevel is known for `npm info`
  * [Fix] ensure publishing can work the first time (#4)
  * [New] add `—force-in-publish` to skip the “in publish” check
  * [Deps] update `semver`, `yargs`
  * [Dev Deps] update `eslint`, `@ljharb/eslint-config`, `nsp`
  * [Tests] fix tests since package x suddenly got updated

1.0.1 / 2016-07-30
==================
  * [Fix] Use `npm info $pkg versions -—json` rather than `nom-package-versions` (#1)
  * [Deps] update `semver`
  * [Dev Deps] update `eslint`, `@ljharb/eslint-config`, `nsp`

1.0.0 / 2016-06-28
==================
  * Initial release.
