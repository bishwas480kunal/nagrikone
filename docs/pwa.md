# Installable NagrikOne web app

First visit defaults to English; saved language choices persist. Invalid saved locale falls back to English. The web app manifest uses relative id/start/scope for GitHub Pages /nagrikone/ and local hosting. Icons: 192, 512 and maskable PNG with an original N monogram.

Install NagrikOne offers the browser prompt when available; otherwise shows Android/desktop browser-menu and iOS Safari instructions in four languages. It does not download an APK or claim app-store availability. Standalone/appinstalled detection hides installation promotion. Installation is optional.

Service worker caches only the public offline.html page. Navigations use the network and fall back to the offline reconnect screen on network failure. Auth, API responses, drafts, tokens and scheme data are never stored in Cache Storage. Existing remember-login browser storage behavior is unchanged. Current schemes, login and checklist saves require internet. Offline changes are not queued. Cache cleanup is scoped to the nagrikone-offline- prefix. Future changes to offline.html require bumping the cache version in sw.js.

Validation: fresh English, retained Hindi, invalid-language fallback, four-language install instructions at 320/449px, simulated prompt/dismiss/install events, manifest/icon sizes, service worker readiness, offline/reconnect and cache allowlist passed. A normal temporary Edge profile reports zero Page.getInstallabilityErrors; isolated incognito test context correctly reports only in-incognito. Actual OS app installation and physical iPhone/Android acceptance remain manual. Browser support reference: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
