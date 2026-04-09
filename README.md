# Remove YouTube Shorts Sticker Ads

A lightweight Tampermonkey userscript that removes shopping sticker overlays and promotional elements from YouTube Shorts.

## What it does

YouTube has been rolling out "sticker ads" on Shorts — tappable product overlays that sit on top of the video. This script automatically removes them as soon as they appear, along with other ad-related overlays.

<img width="1390" height="1117" alt="未命名-1" src="https://github.com/user-attachments/assets/6fd5cb28-0f0f-47db-8969-a15fdcaa0f14" />

**Blocked elements:**
- Shopping product stickers (`.ytOverlayProductStickerHost`)
- Product sticker view models (`yt-product-sticker-view-model`)
- Shopping shelf below Shorts (`ytd-reel-shopping-shelf-renderer`)
- Overlay stickers (`yt-overlay-sticker`)
- Sticker layer container (`#sticker-layer`)

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) (or any userscript manager)
2. Click on `remove-yt-shorts-sticker-ads.user.js` in this repo
3. Click **Raw** — Tampermonkey will prompt you to install

## How it works

Uses a `MutationObserver` on `document.body` to detect and remove targeted elements the moment YouTube injects them into the DOM. No polling, no intervals — just instant removal.

## YouTube changed something?

If a new type of sticker ad appears, right-click it → **Inspect** to find the element tag or class, then add it to the `SELECTORS` array in the script.

## License

WTFPL

## Credits

Originally written with [Claude](https://claude.ai) (Anthropic)

