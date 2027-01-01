// GlassBadge for jinsb
let enabled=true;
function color(r,g,b,a){ try{return cls("UIColor").colorWithRed_green_blue_alpha_(r,g,b,a);}catch(e){return null;} }
function mode(){
 if(pref("hide")) return "hide";
 if(pref("purple")) return "purple";
 if(pref("blue")) return "blue";
 if(pref("black")) return "black";
 return "glass";
}
function badgeColor(){
 const m=mode();
 if(m==="glass") return color(1,1,1,0.12);
 if(m==="purple") return color(0.55,0.35,1,0.9);
 if(m==="blue") return color(0.2,0.6,1,0.9);
 if(m==="black") return color(0.05,0.05,0.05,0.85);
 return null;
}
function apply(){
 const m=mode(), c=badgeColor();
 for(const b of views("SBIconBadgeView")){
  try{
   if(enabled && m==="hide"){ b.setOverrideBadgeBackgroundColor_(null); b.setAlpha_(0); }
   else if(enabled){ b.setOverrideBadgeBackgroundColor_(c); b.setAlpha_(1); try{const l=b.layer(); l.setBorderWidth_(0); try{b.setValue_forKeyPath_(0.85,'layer.transform.scale');}catch(e){}}catch(e){} }
   else { b.setOverrideBadgeBackgroundColor_(null); b.setAlpha_(1); }
  }catch(e){log("[GlassBadge] error",e);}
 }
 log("[GlassBadge]",enabled?m:"off");
}
hook("SBIconBadgeView","setAlpha:",(s,o,v)=>o(enabled&&mode()==="hide"&&v===1?0:v));
hook("SBIconBadgeView","alpha",(s,o)=>{const v=o(); return enabled&&mode()==="hide"&&v===1?0:v;});
hook("SBIconBadgeView","setOverrideBadgeBackgroundColor:",(s,o,v)=>{const c=badgeColor(); return o(enabled&&mode()!=="hide"?c:v);});
onSwitch(on=>{enabled=on;apply();});
apply();
