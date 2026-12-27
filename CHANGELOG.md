# Changelog

## [0.5.1](https://github.com/edlsh/pi-cua/compare/v0.5.0...v0.5.1) (2026-12-27)


### Performance Improvements

* gate desktop prompt guidelines on tool activation ([c710c3b](https://github.com/edlsh/pi-cua/commit/c710c3bb44cc7d82099b9a0c82c05d8edf53e78e))

## [0.5.0](https://github.com/edlsh/pi-cua/compare/v0.4.1...v0.5.0) (2026-12-27)


### ⚠ BREAKING CHANGES

* requires CuaDriver.app 0.87. from_zoom is no longer accepted on click and drag steps.

### Features

* support CUA driver 0.87 ([6b796cb](https://github.com/edlsh/pi-cua/commit/6b796cb77c255f706c9e7181f6a812b2d4ec7ef8))

## [0.4.1](https://github.com/edlsh/pi-cua/compare/v0.4.0...v0.4.1) (2026-12-12)


### Bug Fixes

* **deps:** require cua-core 0.2.3 for stable desktop targets and secure input redaction ([a32fa58](https://github.com/edlsh/pi-cua/commit/a32fa58cc8cf8302f5bfbe2c0cd3fcf85f5f4604))

## [0.4.0](https://github.com/edlsh/pi-cua/compare/v0.3.1...v0.4.0) (2026-12-07)


### Features

* support native toolExposure via options, env, or pi-cua.json ([4cfd5f1](https://github.com/edlsh/pi-cua/commit/4cfd5f1a11f73c53bd64660677a47edcb7a369be))


### Bug Fixes

* guide embedded form input and isolate Pi desktop tests ([1e90c4c](https://github.com/edlsh/pi-cua/commit/1e90c4cf310394be3dcf151c63b8a6107e9e0328))

## [0.3.1](https://github.com/edlsh/pi-cua/compare/v0.3.0...v0.3.1) (2026-11-28)


### Performance Improvements

* delegate shared desktop automation to @edlsh/cua-core ([86cbc1d](https://github.com/edlsh/pi-cua/commit/86cbc1d7908ec85b888fc0504b1e0ab0f26aa3ad))

## [0.3.0](https://github.com/edlsh/pi-cua/compare/v0.2.1...v0.3.0) (2026-11-28)


### Features

* add cua.json config, check:package, OMP test parity, and CI host/macOS matrix ([3c726b8](https://github.com/edlsh/pi-cua/commit/3c726b8079c855d092b93749a84a398e4e5c5f8e))
* add diff reads, newer cua-driver step fields, health_report, and update deps ([e8494be](https://github.com/edlsh/pi-cua/commit/e8494be43c576f5db0f71ac72b41d7c3592915cf))


### Bug Fixes

* read daemon input_schema, dynamic session routing, JEV privacy and reconnect ([f3f7379](https://github.com/edlsh/pi-cua/commit/f3f73791c6f289eb46bc6606272eba3673bab02d))

## [0.2.1](https://github.com/edlsh/pi-cua/compare/v0.2.0...v0.2.1) (2026-11-24)


### Bug Fixes

* **deps:** update @trycua/cua-driver to 0.61.3 ([607f909](https://github.com/edlsh/pi-cua/commit/607f9096f5b465662f3ae521ba908540f3c8061a))

## [0.2.0](https://github.com/edlsh/pi-cua/compare/v0.1.2...v0.2.0) (2026-11-13)


### Features

* /desktop warns when CuaDriver.app is older than the SDK ([765d9d5](https://github.com/edlsh/pi-cua/commit/765d9d50cdb132c79c2eff6f3dc74049da539862))
* drag in the background by default, like every other step ([63c7a4e](https://github.com/edlsh/pi-cua/commit/63c7a4e79cbe0b2e29dc674f3999f40095d1a616))
* ship CHANGELOG.md so Pi shows what changed after an update ([e34df5d](https://github.com/edlsh/pi-cua/commit/e34df5d42722669caeaab1c10be6744f7b80798e))
* show the driver's next step and the windows an action opened ([db232bc](https://github.com/edlsh/pi-cua/commit/db232bc6abef42c977c9ef24acb4768a7c452592))


### Bug Fixes

* **deps:** update @trycua/cua-driver to 0.49.1 ([cd8b1a0](https://github.com/edlsh/pi-cua/commit/cd8b1a05b1fd1bc19af211f3cc7772ad1ba63832))

## [0.1.2](https://github.com/edlsh/pi-cua/compare/v0.1.1...v0.1.2) (2026-11-02)


### Bug Fixes

* **deps:** update @trycua/cua-driver to 0.38.0 ([640fe2e](https://github.com/edlsh/pi-cua/commit/640fe2e584e3da817a896d81f66be2a75e7841a6))

## [0.1.1](https://github.com/edlsh/pi-cua/compare/v0.1.0...v0.1.1) (2026-11-01)


### Miscellaneous Chores

* release 0.1.1 ([8fe79c4](https://github.com/edlsh/pi-cua/commit/8fe79c4b75ccfd0e962ad225565247d8341070e2))

## [0.1.0](https://github.com/edlsh/pi-cua/releases/tag/v0.1.0) - 2026-10-19

_Initial release._
