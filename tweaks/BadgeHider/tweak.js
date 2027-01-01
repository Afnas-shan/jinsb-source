// GlassBadge for jinsb
// Event-driven only: no timers, no polling.

const BADGE = "SBIconBadgeView";
const SCALE = 0.85;

// First switched-on entry wins. Values are [red, green, blue, alpha].
const STYLES = [
  ["purple", [0.55, 0.35, 1, 0.9]],
  ["blue",   [0.2, 0.6, 1, 0.9]],
  ["black",  [0.05, 0.05, 0.05, 0.85]],
  ["glass",  [1, 1, 1, 0.12]],
];

let enabled = true;
let hidden = false;  // current setting, cached so hooks stay cheap
let tint = null;     // cached UIColor, null = stock red badge
let bounce = false;
let didHide = false; // restore alpha only if this tweak changed it

function makeColor(rgba) {
  try {
    return cls("UIColor").colorWithRed_green_blue_alpha_(...rgba);
  } catch (e) {
    log("[GlassBadge] color error", e);
    return null;
  }
}

function readSettings() {
  hidden = enabled && !!pref("hide");
  const style = enabled && !hidden && STYLES.find(([key]) => pref(key));
  tint = style ? makeColor(style[1]) : null;
  bounce = enabled && !hidden && !!pref("bounce");
}

function styleBadge(badge) {
  try {
    badge.setOverrideBadgeBackgroundColor_(tint);
    badge.setValue_forKeyPath_(tint ? SCALE : 1, "layer.transform.scale");
    if (hidden) badge.setAlpha_(0);
    else if (didHide) badge.setAlpha_(1);
  } catch (e) {
    log("[GlassBadge] style error", e);
  }
}

// One short spring, run by Core Animation. It removes itself when done.
function playBounce(badge) {
  try {
    if (!badge.window()) return; // called on removal too
    const size = tint ? SCALE : 1;
    const spring = cls("CASpringAnimation").animationWithKeyPath_("transform.scale");
    spring.setFromValue_(size * 0.4);
    spring.setToValue_(size);
    spring.setStiffness_(300);
    spring.setDamping_(14);
    spring.setDuration_(0.45);
    badge.layer().addAnimation_forKey_(spring, "glassBounce");
  } catch (e) {
    log("[GlassBadge] bounce error", e);
  }
}

function refresh() {
  readSettings();
  for (const badge of views(BADGE)) { styleBadge(badge); if (bounce) playBounce(badge); }
  didHide = hidden;
}

// Keep SpringBoard from undoing the style.
hook(BADGE, "setAlpha:", (self, orig, alpha) => orig(hidden ? 0 : alpha));
hook(BADGE, "setOverrideBadgeBackgroundColor:", (self, orig, color) => orig(tint || color));

// Style badges that appear later.
hook(BADGE, "didMoveToWindow", (self, orig) => {
  orig();
  if (hidden || tint || bounce) after(0, () => {
    styleBadge(self);
    if (bounce) playBounce(self);
  });
});

onPrefs(refresh);
onSwitch(on => {
  enabled = on;
  refresh();
});
refresh();
