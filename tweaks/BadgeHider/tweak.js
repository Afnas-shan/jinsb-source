// Badge Hider diagnostic prototype for jinsb.
// This build ONLY inspects/logs SpringBoard objects. It does not change badge visibility.

function inspectBadgeViews() {
  log("[BadgeHider] ---- diagnostic start ----");
  log("[BadgeHider] device", device.model, "iOS", device.system);

  try {
    const badgeClass = cls("SBIconBadgeView");
    if (!badgeClass) {
      log("[BadgeHider] SBIconBadgeView class is not loaded");
      return;
    }

    log("[BadgeHider] SBIconBadgeView methods:", badgeClass._shortMethodDescription());

    const badgeViews = views("SBIconBadgeView");
    log("[BadgeHider] visible SBIconBadgeView instances:", badgeViews.length);

    const limit = Math.min(badgeViews.length, 12);
    for (let i = 0; i < limit; i++) {
      let current = badgeViews[i];
      log("[BadgeHider] badge", i, "ivars:", current._ivarDescription());

      // Walk a few parent views. This may reveal the owning SBIconView or related container.
      for (let depth = 1; depth <= 4; depth++) {
        try {
          current = current.superview;
          if (!current) break;
          log("[BadgeHider] badge", i, "superview depth", depth, "ivars:", current._ivarDescription());
        } catch (parentError) {
          log("[BadgeHider] parent inspection stopped:", String(parentError));
          break;
        }
      }
    }
  } catch (error) {
    log("[BadgeHider] diagnostic error:", String(error));
  }

  log("[BadgeHider] ---- diagnostic end ----");
}

if (pref("enabled")) {
  inspectBadgeViews();
}

onSwitch(on => {
  log("[BadgeHider] diagnostics", on ? "enabled" : "disabled");
  if (on) inspectBadgeViews();
});
