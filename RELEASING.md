# Release checklist (download button)

The site download button opens a direct file URL. It only works if the release asset keeps the same name.

Every new release must:
1. Be published as a normal release (not draft, not prerelease), only after the owner approves the exact build.
2. Include an asset named exactly `ShadoTech-Setup.exe`.
3. Then the site can use the stable URL that always points to the newest release:
   https://github.com/1500gb/shado-tech/releases/latest/download/ShadoTech-Setup.exe
   In `index.html` set `DL_URL` to that URL once the first `ShadoTech-Setup.exe` release exists.

Current button URL (until then):
https://github.com/1500gb/shado-tech/releases/download/v0.4-B5bo-1009/ShadoTech-1009BO-GATE.exe

`RELEASE_APPROVED` in `index.html` is a code switch: `false` shows "coming soon". Set it to `true` only after the owner approves the build.
