// ==UserScript==
// @name         Remove YT Shorts Sticker Ads
// @namespace    https://github.com/MikeWuang/remove-yt-sticker-ads
// @version      1.2
// @description  Removes shopping sticker overlays and ad elements from YouTube Shorts
// @match        https://www.youtube.com/*
// @run-at       document-body
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const SELECTORS = [
    '.ytOverlayProductStickerHost',
    'yt-product-sticker-view-model',
    'ytd-reel-shopping-shelf-renderer',
    'yt-overlay-sticker',
    '#sticker-layer',
  ];

  function remove(root) {
    for (const s of SELECTORS) {
      for (const el of root.querySelectorAll(s)) {
        el.remove();
      }
    }
  }

  function start() {
    remove(document);

    new MutationObserver(function (muts) {
      for (const mut of muts) {
        for (const n of mut.addedNodes) {
          if (n.nodeType !== 1) {
            continue;
          }
          if (SELECTORS.some(function (s) { return n.matches(s); })) {
            n.remove();
          } else {
            remove(n);
          }
        }
      }
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.body) {
    start();
  } else {
    document.addEventListener('DOMContentLoaded', start);
  }
})();
