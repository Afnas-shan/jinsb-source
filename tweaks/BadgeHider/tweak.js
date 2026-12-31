// Badge Hider for jinsb - hides home screen icon badges
let enabled = true;
function apply() {
  for (const v of views("SBIconBadgeView")) {
    try { v.setHidden_(enabled); v.setAlpha_(enabled ? 0 : 1); } catch (e) {}
  }
  log("[BadgeHider]", enabled ? "badges hidden" : "badges shown");
}
hook("SBIconBadgeView", "didMoveToWindow", (self, orig) => {
  orig();
  try { self.setHidden_(enabled); self.setAlpha_(enabled ? 0 : 1); } catch (e) {}
});
hook("SBIconBadgeView", "layoutSubviews", (self, orig) => {
  orig();
  if (enabled) { try { self.setHidden_(true); self.setAlpha_(0); } catch (e) {} }
});
onSwitch(on => { enabled = on; apply(); });
apply();
