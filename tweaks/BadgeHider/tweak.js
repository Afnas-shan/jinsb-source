// Badge Hider / Glass Badge for jinsb
let enabled = true;
function color(r,g,b,a){ try{ return cls("UIColor").colorWithRed_green_blue_alpha_(r,g,b,a); }catch(e){ log("[BadgeHider] color error",e); return null; } }
function badgeColor(){
  if (pref("glass")) return color(1,1,1,0.2);
  if (pref("purple")) return color(0.55,0.35,1,0.9);
  if (pref("blue")) return color(0.2,0.6,1,0.9);
  if (pref("black")) return color(0.05,0.05,0.05,0.85);
  return null;
}
function apply(){
  const c = badgeColor();
  for (const b of views("SBIconBadgeView")) {
    try{
      if (enabled && c){ b.setOverrideBadgeBackgroundColor_(c); b.setAlpha_(1); try{ const l=b.layer(); l.setBorderWidth_(1); l.setBorderColor_(color(1,1,1,0.6).CGColor()); l.setCornerRadius_(12); }catch(e){} }
      else if (enabled){ b.setOverrideBadgeBackgroundColor_(null); b.setAlpha_(0); }
      else { b.setOverrideBadgeBackgroundColor_(null); b.setAlpha_(1); }
    }catch(e){ log("[BadgeHider] error",e); }
  }
  log("[BadgeHider]", enabled ? (c?"glass/color badge":"hiding") : "showing");
}
hook("SBIconBadgeView","setAlpha:",(self,orig,v)=> orig(enabled && !badgeColor() && v===1 ? 0 : v));
hook("SBIconBadgeView","setOverrideBadgeBackgroundColor:",(self,orig,v)=>{ const c=badgeColor(); return orig(enabled && c ? c : v); });
onSwitch(on=>{ enabled=on; apply(); });
apply();
