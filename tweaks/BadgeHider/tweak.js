// Badge Hider / Custom Badge for jinsb
let enabled = true;
function customText() {
  if (!pref("useCustom")) return null;
  if (pref("heart")) return "❤️";
  if (pref("dot")) return "•";
  if (pref("bang")) return "!";
  return "🔥";
}
function apply() {
  const t = customText();
  for (const b of views("SBIconBadgeView")) {
    try {
      if (enabled && t) { b.setOverrideText_(t); b.setAlpha_(1); }
      else if (enabled) { b.setOverrideText_(null); b.setAlpha_(0); }
      else { b.setOverrideText_(null); b.setAlpha_(1); }
    } catch(e){ log("[BadgeHider] error", e); }
  }
  log("[BadgeHider]", enabled ? (t ? "custom "+t : "hiding") : "showing");
}
hook("SBIconBadgeView", "setAlpha:", (self, orig, v) => {
  const t = customText();
  return orig(enabled && !t && v === 1 ? 0 : v);
});
hook("SBIconBadgeView", "setOverrideText:", (self, orig, v) => {
  const t = customText();
  return orig(enabled && t ? t : v);
});
onSwitch(on => { enabled = on; apply(); });
apply();
