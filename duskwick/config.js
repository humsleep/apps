// The ONE place for the App Store address of Wickhollow (every page under /apps/duskwick/ reads it).
// Empty until the App Store record exists. Then put the full address here, e.g.
//   var APP_STORE_URL = "https://apps.apple.com/app/id1234567890?pt=<provider>&ct=web_daily";
// and run `node _scripts/duskwick-days.mjs` once (it adds the Smart App Banner to the daily pages
// from the id in this address). Commit and push.
var APP_STORE_URL = "https://apps.apple.com/app/id6824525304?ct=web_daily";
// Toss mini-app share link (made in the Toss app by getTossShareLink, intoss://duskwick). Korean browsers get
// a second button to it (app-store.js); visits through it count as Toss organic visitors. Empty = no button.
var TOSS_URL = "https://tossminiapp.com/s/9abopxhy";
