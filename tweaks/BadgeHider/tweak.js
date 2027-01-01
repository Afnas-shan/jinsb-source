// Badge Hider for jinsb
// Only affects SpringBoard icon badge opacity.

let enabled = true;

function applyToVisibleBadges() {
  const badges = views("SBIconBadgeView");
  for (const badge of badges) {
    try {
      badge.setAlpha_(enabled ? 0 : 1);
    } catch (e) {
      log("[BadgeHider] update error:", e);
    }
  }
  log("[BadgeHider]", enabled ? "hiding" : "showing", badges.length, "badges");
}

hook("SBIconBadgeView", "alpha", (self, orig) => {
  const value = orig();
  return enabled && value === 1 ? 0 : value;
});

hook("SBIconBadgeView", "setAlpha:", (self, orig, value) => {
  return orig(enabled && value === 1 ? 0 : value);
});

onSwitch(on => {
  enabled = on;
  applyToVisibleBadges();
});

applyToVisibleBadges();
