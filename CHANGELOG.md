# Changelog

All notable changes to HORDEFALL. Play the latest version at https://drenog256.github.io/hordefall-play/

## 0.7.0 (2026-12-06)

### Worlds
- Two new worlds, with the same day and night:
  - **Old Haven**, a ruined city: buildings, narrow streets and alleys, parks, car lots, wrecks at the curb, street lamps (some dead, some flickering) and neon on the roofs at night.
  - **Thornwood**, an old forest: trees, fallen logs, mossy rocks, bogs and dirt trails, with swarms of fireflies that light up the dark.
- A world opens when you reach the dropship in the one before it. Old Haven opens after an extraction on Mal-Bago, Thornwood after one in Old Haven. If you have already extracted on Mal-Bago, Old Haven is open.
- Later worlds are tougher (+12% and +25% enemy health) and pay more scrap (+20% and +40%).
- Choose your world on the worlds screen: tap a card, or use ←/→ on a keyboard. The hub shows where you will drop.

### Turret and ammunition
- The Twin Turret starts weaker (8 damage, slower volleys) and gains more per level.
- Ammo belts are new parts. Each one feeds a turret next to it:
  - AP rounds hit elites, colossi and big enemies harder.
  - Incendiary rounds set enemies on fire.
  - HE rounds burst on impact, but the turret fires a little slower.
- The incendiary belt is in crates from the start. Garage Rat unlocks the AP belt and Sharpshooter the HE belt.
- A belt that touches no turret shows NO FEED in the garage.

### Magnet and tires
- Pickup range only grows with a Scrap Magnet on your machine. Without one, the range stays small and Tractor Field no longer shows up on level-ups. The Magnet upgrade is now called Magnet Coils and makes the part pull harder.
- Tires are level-up cards:
  - Fit Offroad, Slicks, Spiked or Monster tires. Other drives get tracks, feet or a skirt instead.
  - Or improve the set you have, up to level 3. Each level adds half the gain again, and the drawback stays the same.

### The horde
- Early enemies have about 20% more health:

  | Enemy | Health |
  |---|---|
  | Sludgeling | 16 → 20 |
  | Husk | 36 → 44 |
  | Bloat | 56 → 66 |
  | Bog troll | 170 → 196 |
  | Droplet | 8 → 10 |
  | Sporeling | 36 → 43 |
- The horde no longer follows you as one blob. Some enemies chase you, some cut off where you are heading and some come round the side, and each one sways a little.
- Enemies you leave behind when you drive away come back from around you, often from ahead. New enemies never appear inside a building or a tree.

### Fixes and look
- The flamer's light no longer flickers. Weapons on the nose or tail no longer jam from hits, and the flame stays on the nose every frame.
- Machines show more detail: chamfered corners, bevelled edges, panel seams, wheel arches, track skirts, leg joints, tail lights, a rear bumper, and a grille when nothing is bolted to the nose.

## 0.6.0 (2026-12-06)

### Driving
- Every machine pulls away at its own pace. 0 to 90% of top speed now takes from about 1 s (crab) to 2.7 s (fortress), where all of them took under 0.9 s before. Top speeds and brakes stay the same.
- Each drive pulls in its own way: wheels ease off toward top speed, treads pull hard from a standstill, hovers spool up with a lag, walkers reach their pace quickly. Roads still give 8% more top speed.

### Damage and armor
- Hits come from a side. Each one lands on the outermost part on that side of the machine.
- Armor plates catch 60% of a hit on their side (more for rarer plates), with a tink, sparks and a grey number. They dent, break when worn through and fix themselves after a quiet moment. Plates no longer cut damage from every side, so they belong on the outside.
- A ram plow up front takes half of a frontal hit. A weapon hit on the outside can jam for a moment, an acid tank can leak, an ammo rack can go off.
- The garage draws the shell around the grid, steel where armor covers it and red where it is bare, and shows how much of it is covered. Fragile parts on the outside get a warning.
- The starting kit puts its armor on the outside but leaves the nose and tail free for plows, flamers, lights and mines.

### Look
- Parts look like mounted hardware instead of coloured tiles: steel plates with rivets whose rim stands past the hull, a plow blade and flamer nozzle past the nose, a striped mine hatch at the tail, engines with exhaust pipes that smoke when you accelerate.
- The rocket pod turns toward its targets like the other gun heads. The tesla coil crackles. The scrapyard cards show the gun heads too.

### Updates
- On a slow connection the app could keep starting an old version: after 4 s it showed the saved copy and dropped the download. Now the download finishes in the background and replaces the saved copy, so the next start has the new version.

## 0.5.0 (2026-12-06)

### Driving
- New handling model. Wheels have grip that can break into a slide, weight changes how a machine accelerates, brakes and turns, and the front wheels visibly steer. Treads turn on the spot, hovers drift through fast turns and walkers wade. Each chassis keeps its top speed within 2% of 0.4.
- A driver layer under the stick: braking into tight corners, quick U-turns, and backing out on its own when you are stuck against a rock or wreck.
- Collisions: clipping a rock with a corner spins you. Ploughing through the horde slows you a little and nudges your heading. A colossus stomp pushes light machines further than heavy ones.
- Mud has depth now: soft-edged pools where heavy machines sink and light ones skate. Hovers skim over it and ogres wade through. Wheels throw spray, fast entries splash, and the mud keeps ruts for a while. Dirt builds up on the paint, and sliding leaves tire marks.
- Hills: the ground is shaded by its height, lit from the top left. For now it is only the look; slopes do not change the driving yet. `?flat` turns it off.
- Desktop keys work like a car: W/S or ↑/↓ for gas and brake/reverse, A/D or ←/→ to steer. Options → Keys → Map brings back driving where you press.
- The 0.4 handling is still there for comparison: add `?drive=legacy` to the address.

### Phone
- Sound works with the iPhone silent switch on.
- Steadier touch stick: the base stays where your thumb landed, and the steering ignores the jitter of a thumb near the centre. A short drag gives less gas.
- A short wave call when a new wave starts.
- A short buzz on big knocks (Android; iPhones do not support it).

### Scrap and progression
- Scrap drops in the world, like gold in Vampire Survivors. Bolts (1), gears (5) and big gears (20) come from kills now and then, always from elites, colossi and crates, and from oil drums that turn up around you: ram one and it spills. By night the drums burn and light the dark. The magnet pulls scrap in, a counter under the kills shows it, and you keep it when you die. The dropship pays 50 more on extraction. Scrap bonuses (Greed, vehicle traits, heat, ULTRA, HUNTED) count when you pick it up.
- Race prestige replaces Yard Contacts. Runs give the race you drove slow XP. A prestige level costs scrap and Brood Eggs, and nudges that race's scrapyard odds toward Rare and better (5 levels).
- Brood Eggs: a colossus drops one half the time, and the late colossus always does.
- Vat Marks are gone. Yard Favours and Workshop Bench are scrap upgrades now and keep their levels. Every mark left over, and every mark spent on Yard Contacts, becomes 30 scrap. Retiring a pilot adds prestige to their race, and Big Family gives a Brood Egg.

### HUD and look
- Speed in km/h under the hull bar.
- Your passive items with their levels under the weapons.
- Headlights are off by day.

### Tools
- `tools/test/drive.mjs`: a headless driving test for every chassis, comparing legacy and new handling (top speed, acceleration, turning, U-turns, mud, hills, rock hits, crowds).

## 0.4.0
- Extraction at 15:00: a dropship lands nearby, and you have to reach it and hold on.
- Worlds (Mal-Bago open, three more to come) and hidden modifiers after the first extraction (ULTRA).
- Tighter fights: a weaker turret, new weapons on level-up, and standing still gets you killed.
- Better driving, roadside garages for rearranging parts, a working stash, fairer scrapyard machines.

## 0.3.0
- Slower and squishier: fewer but tougher enemies, slower levels, rare crates, scarce scrap.
- Parts are welded once you drive on. Four new weapons: Flamer, Mines, Railgun and Thumper.
- A real wasteland with biomes, rocks, wrecks, roads and mud. Ogres smash, trample and wade.

## 0.2.1
- Sound and music on/off, quiet in the background, and a new lead melody.

## 0.2.0
- First public build: survive until dawn in a generated machine, with a scrapyard, a garage grid and meta progression. Runs as a phone app, offline too.
