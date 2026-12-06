var e=`battle-mechanics`,t=`community/battle-mechanics.md`,n=`/community/battle-mechanics`,r=`Battle Mechanics: Community Notes`,i=`Community`,a=`Community Notes`,o=[{id:`wait-time`,label:`1. The Wait Time (WT) System`},{id:`regeneration`,label:`2. MP and HP Regeneration`},{id:`attributes`,label:`3. Stats: Main and Derived`},{id:`damage-and-hit-rate`,label:`4. Damage, Elements, and Hit Rate`},{id:`status-effects`,label:`5. Abnormal Status and Turn Control`}],s=`<div class="wiki-center"><span class="wiki-display-text"><span style="color: #fbbf24"><b>Battle Mechanics: Community Notes</b></span></span><br>
<span style="color: #86efac">Turn order, stats and damage</span><br><br></div>
<p>This page explains how the battle engine resolves a turn: wait time, regeneration, attributes, damage, and status control. It is a compact reference for players who want to understand the numbers behind the tactics.</p>
<hr>
<h2 id="wait-time">1. The Wait Time (WT) System</h2>
<p>Every battle begins with each unit counting down from its own maximum WT. The maximum is derived from the unit AGI, the WT modifiers of all equipped gear, and a class WT penalty; a lower maximum means the unit acts sooner.</p>
<div class="wiki-table-wrap"><table class="wiki-table"><caption>Turn length depends on what you do</caption><thead><tr><th>Action taken on the turn</th><th>WT reset value</th></tr></thead><tbody><tr><td><span style="color: #fbbf24"><b>Move and act</b></span></td><td>Full maximum WT</td></tr><tr><td><span style="color: #fbbf24"><b>Move or act (one only)</b></span></td><td>3/4 of maximum WT</td></tr><tr><td><span style="color: #fbbf24"><b>Wait (neither)</b></span></td><td>1/2 of maximum WT</td></tr></tbody></table></div>
<p>Most status effects that alter turn order work by changing the current WT or the multiplier used at the end of a turn:</p>
<ul>
<li><span style="color: #86efac">Quick:</span> subtracts part of the current WT and shortens later turns.</li>
<li><span style="color: #86efac">SlowMove:</span> adds WT (even past the maximum) and lengthens later turns.</li>
<li><span style="color: #86efac">Paradigm / DeepKiss:</span> set WT to zero for an immediate turn.</li>
<li><span style="color: #86efac">Dominion:</span> freezes the WT counter for a duration.</li>
<li><span style="color: #86efac">Summons and reinforcements:</span> typically enter at 0 WT; revived units begin at full WT.</li>
</ul>
<hr>
<h2 id="regeneration">2. MP and HP Regeneration</h2>
<p>Units start a battle with no MP. MP is regenerated as WT counts down — roughly one point per 20 WT — so slower units regain more MP between turns. Some robes double MP regeneration, and certain angel equipment regenerates HP on the same timer. Remainder WT is carried over for regeneration purposes only.</p>
<p>Practical consequence: expensive spells become affordable as the battle runs longer, and equipment that changes WT or regeneration changes your effective casting rate. See our Magic Spells and Items &amp; Relics pages for the abilities and gear themselves.</p>
<hr>
<h2 id="attributes">3. Stats: Main and Derived</h2>
<p>Characters are defined by nine core values — HP, MP, STR, VIT, INT, MEN, AGI, and DEX, plus weight-related values derived from equipment. Classes modify how quickly each one grows per level and impose alignment or element requirements. The original guide credits class data with minimum growth values, with actual level-ups sometimes one or two points higher.</p>
<p>Our Tutorial &amp; Stats, Academy, and Divine Inquisition pages cover the in-game explanation of these values; the community Character FAQ and Stat Growth Guide go deeper into per-class numbers.</p>
<hr>
<h2 id="damage-and-hit-rate">4. Damage, Elements, and Hit Rate</h2>
<p>Damage is computed from the attacker stats, the weapon or spell power, class-specific damage multipliers, and elemental affinities. Some classes take noticeably more or less damage from physical, wind, earth, fire, ice, holy, or dark attacks — for example, Berserkers resist dark magic but are slightly vulnerable to holy magic. Hit rate is a separate check influenced by the attacker accuracy and target evasion, so a high-damage attack can still miss.</p>
<p>Special attacks have their own rules: some use fixed or proportional damage, some scale with HP or MP, and a few unique techniques from named characters bypass the normal formulas entirely. Our Special Abilities page lists which units can use them.</p>
<hr>
<h2 id="status-effects">5. Abnormal Status and Turn Control</h2>
<p>Status effects fall into three groups: those that change WT (Quick, SlowMove, Paradigm, Dominion), those that change damage or accuracy (buff/debuff spells and special skills), and those that block or reverse actions. Because WT controls turn order, a well-timed Quick or Paradigm is often more valuable than raw damage — a theme that the community Complete Battle Guide explores in practice.</p>`,c={slug:e,sourceFile:t,route:n,title:r,category:i,group:a,toc:o,contentHtml:s};export{i as category,s as contentHtml,c as default,a as group,n as route,e as slug,t as sourceFile,r as title,o as toc};