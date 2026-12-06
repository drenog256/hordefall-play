# HORDEFALL: game design notes

State of version 0.7.0. These notes describe what the game does and why. The exact numbers live in `index.html`; the names in `code` point to them.

## The feel we are after

Early Vampire Survivors, on wheels. You start squishy and do not know what to do yet. There is a lot to find out, progress is slow and money is scarce, so every small gain matters. A run is tight and a bit frightening: standing still gets you killed, and no single weapon carries a run. The game explains little. The player finds things out.

## A run

- **15 minutes** (`RUN_END = 900`). One wave per minute, each with a name (`WAVES`). On phones a short call announces each wave.
- **Day and night.** Dusk starts at 06:00 and full night falls at 09:00, both 30 s earlier per heat level. At night aimed weapons only hit what is lit: headlights, flares, glowing spores, acid, burning oil drums.
- **Vat colossi** arrive at 04:00, 08:00 and 12:00 (`COLOSSI`). Each drops a hoard crate, scrap and, half the time, a Brood Egg (always from 11:30 on).
- **Extraction.** At 15:00 a dropship lands nearby. Drive into its zone and hold on to be lifted out. A survivor can then stay in service (veteran star, higher rank, more heat) or retire (heirloom trait for the next scrapyard roll, prestige for the race).
- **Death** ends the pilot. The pilot joins the lineage either way.

## Worlds (`WORLDS`, `WDEF`)

Every world has the same run: 15 minutes, dusk at 06:00, night at 09:00, colossi and a dropship at 15:00. The ground is generated per 512 px chunk from the position, so a world looks the same every run.

| World | Look | Opens when | Enemy health | Scrap |
|---|---|---|---|---|
| Mal-Bago | sand, salt flats, red canyons, scrap fields, winding roads, mud | from the start | ×1 | ×1 |
| Old Haven | a ruined city on a street grid | you reach the dropship on Mal-Bago | ×1.12 | ×1.2 |
| Thornwood | an old forest with dirt trails and bogs | you reach the dropship in Old Haven | ×1.25 | ×1.4 |

- **Unlocks** are the achievements EXTRACTED (Mal-Bago) and CITY LIGHTS (Old Haven). Extractions are counted per world (`M.wext`), and so is the best time (`M.wbest`). Saves from before 0.7 count their old extractions as Mal-Bago ones. `?worlds` opens every world for testing.
- **Old Haven:**
  - **Streets** run along every chunk edge, 92 px wide plus sidewalks, and every third one is a 140 px avenue. Each chunk is one block: a tower, two or four buildings with alleys of about 60 to 85 px between them, a park, a car lot (now and then a garage), or a ruin with rubble. The four blocks around the start are a plaza.
  - **Buildings** are boxes: they collide as rectangles with rounded corners (`cpt`), and their roofs sit a little above the footprint with the street face showing below. They are drawn as shapes every frame, not as sprites, to save memory on phones.
  - **At night,** lit windows and neon on the roofs glow. Neon lights up the street below it. About half the street lamps work, and some of them flicker. Wrecks stand at the curb.
- **Thornwood:**
  - **Biomes:** glades (open, flowers), woods, deep woods (trees closer together) and bogs (mud pools, dead trees).
  - **Obstacles:** trees keep a gap a machine fits through, and a few are mossy rocks and fallen logs. Ogres smash trees, logs and planters like rocks.
  - **At night,** firefly swarms drift about and light up the ground around them.
- **Spawning:** enemies, drums, crates and the dropship zone never appear inside a building or tree. In the city the dropship lands on a crossing.

## Machines

- **Four races, nine chassis.** Orcs: buggy, hauler (wheels), crawler (treads). Goblins: kart (wheels), crab (legs). Lizardfolk: skimmer, dart (hover). Ogres: walker (legs), fortress (treads). Orcs are free; the others cost 150, 400 and 900 scrap.
- **Generated in the scrapyard.** Three offers per visit, rolled from trade-off traits and ranked Junk to Legendary. The rank odds depend on the race's prestige (see below).
- **Grid building.** Parts from crates are puzzle pieces on the chassis grid and only work when linked to the cockpit. Once you drive on, they are welded in place. Roadside garages let you rearrange for scrap.
- **Looks.** In the game and on the scrapyard cards, parts are drawn as hardware on mounts: plates whose rim stands proud of the hull, gun heads that turn toward their target (turret, rail, tesla, rocket pod, searchlight), a plow blade and flamer nozzle past the nose, a mine hatch at the tail, engines with exhaust pipes that smoke under throttle. The hull has chamfered corners, a bevel lit from the top left, panel seams, wheel arches or track skirts or leg joints, tail lights and a rear bumper, and a grille when the nose is bare. The garage keeps the plain coloured tiles so the grid stays readable.

## Driving (the v2 model, `DRIVE`)

- **Fixed 120 Hz physics substeps**, drawn interpolated.
- **Pull-away:** each chassis has its own pull (`CHASSIS[].pull`): how hard it accelerates, apart from top speed and brakes. Time to 90% of top speed on flat ground runs from about 1 s (crab) to 2.7 s (fortress). Roads give +8% top speed.
- **Wheels:** a tire model with grip that can break into a slide, plus a driver layer. They pull strongly from a stop and ease off toward top speed. The driver brakes into tight corners, commits to a U-turn direction and backs out when pinned.
- **Treads:** skid steering, can pivot on the spot, pull hard from a standstill, mud hurts less.
- **Hover:** thrust along the heading that spools up with a lag, capped side grip, so it drifts in fast turns and ignores mud.
- **Legs:** no slip. They walk toward the stick, ogres wade through mud.
- **Collisions:** the machine is three circles along its axis. Rock contacts give an impulse at the contact point, so a clipped corner spins you. Enemies have a small mass, and crowds slow and nudge you.
- **Mud** is a depth field from 0 to 1. The slowdown comes from grip and drag, not a speed cap.
- **Hills:** a heightfield shades the ground (hillshade, lit from the top left). Slopes do not change the driving yet. When they do, check the slope force: with the softer pull, the test slope (.15) slows a fortress to about 27 px/s.
- **Controls:** the touch stick appears where the thumb lands and stays there. It only follows a thumb that wanders more than 2.6 ring widths away. Its angle is smoothed near the centre. Desktop keys are car-style by default, with map-style in Options.
- **Legacy model:** the 0.4 handling stays available as `?drive=legacy` for comparison.
- **Test:** `tools/test/drive.mjs` measures every chassis in both models.

## Fighting

- **Weapons fire on their own:** Twin Turret, Tesla Coil, Rocket Pod, Acid Sprayer, Drone Bay, Ram Plow, Flamer, Mine Layer, Railgun and Thumper. Level-ups offer new weapons and weapon levels (up to 6 weapons), plus passive items.
- **Twin Turret** starts at 8 damage every 0.82 s and grows with levels. **Ammo belts** (`feeds`) next to a turret change all of its rounds:

  | Belt | Effect | Unlock |
  |---|---|---|
  | AP | +50% per belt against elites, colossi and heavy enemies | Garage Rat |
  | Incendiary | sets the target on fire for 2.5 s (35% of the hit per belt, over time) | in crates from the start |
  | HE | a small burst (half the hit per belt) around the target; the turret fires 15% slower | Sharpshooter |

  A belt that touches no turret does nothing and shows NO FEED in the garage.
- **Front and rear weapons** (plow, flamer, mines) never jam from hits.
- **Magnet:** the pickup range is small and only grows with a Scrap Magnet on the machine. Tractor Field is only offered with one, and the Magnet Coils upgrade strengthens it.
- **Tires** (`TIRE`) are level-up cards. Each one either fits another set (Offroad, Slicks, Spiked or Monster) or improves the one you have, up to level 3. Each level adds half the positive effect again, and the drawback stays. The name follows the drive: tires, tracks, feet or skirt. The set shows with the passives.
- **Passive items** show with their level under the weapons: Overcharge, Coolant Loop, Wide Load, Reinforced Hull, Auto-Repair, Tractor Field, Blast Plating, Slow Burn and Lucky Dice.
- **The horde:** sludgelings (20 HP), husks (44), bloats (66, split on death), bog trolls (196, regenerate), droplets (10) and sporelings (43, glow at night). Health grows over the run (`G.hpMul`).
- **How they come at you:** each enemy has a role. Some chase you, some aim where you will be, and some come round the side. Each one sways a little, so the horde spreads out instead of trailing you as one blob. Enemies left behind off-screen while you drive away come back from around you, often from ahead. Elites are bigger and drop crates, every other one or every one when HUNTED.
- **XP shards** are blue, and the pickup range starts small.

## Damage and armor (`damagePlayer`, `ARM`)

Every hit comes from a direction: contact from the enemy that hits hardest, crashes from the front, a colossus stomp from its centre. The hit lands on the outer cell of the hull on that side (`shellCells`: 32 directions, worked out per chassis).

| What sits there | What happens |
|---|---|
| Armor plate | catches 60% of the hit (+5% per rarity step), sparks and a tink, the number shows grey |
| Ram plow | catches 50% |
| A weapon | 40% chance it jams for 0.9 s |
| Acid tank | 30% chance it leaks (more with some vehicle traits) |
| Ammo rack | 30% chance it goes off: the hit does 1.5× |
| Bare hull or anything else | the full hit |

- **Plates wear.** Each has (12 + 10 per cell) × rarity HP. Hits use it up and dents show. At 0 the plate is breached and stops catching hits. After 2.5 s without a hit it repairs itself at 5 HP/s.
- **Placement matters.** Armor only helps on the side it sits on, so a plate belongs on the outside. Fragile parts on the outside get a warning, and so do they in the garage. The garage draws the shell around the grid: steel where armor covers it, red dashes where it is bare, and shows the share of the shell covered.
- **Still global:** chassis armor, vehicle traits, the Plating upgrade and Reinforced Hull cut every hit.
- **Auto-placement** (starting kit) puts armor where it closes most of the shell, the front counting extra, but keeps it off the nose and tail cells so plows, flamers, lights and mines still fit.

## Scrap: the one currency

Scrap works like gold in Vampire Survivors: you see it drop, you pick it up, and you keep it even if you die (`SCRAPV`). Each pickup is a bolt (1), a gear (5) or a big gear (20).

| Source | Scrap |
|---|---|
| Small enemy | 1.5% chance of a bolt |
| Bloat, troll | 7% chance of a bolt |
| Elite | 6 |
| Colossus | 15, plus its hoard crate |
| Supply / elite / hoard crate | 2 / 5 / 12 when opened |
| Oil drum (ram it) | one pickup: bolt 50 : gear 10 : big gear 1 |
| Extraction | 50 from the dropship |

- **Oil drums** turn up around the player every 10 to 18 s, at most 5 at a time, 520 to 900 px away. They are the main source, like the braziers in Vampire Survivors. At night they burn and light the area.
- **Bonuses:** Greed, vehicle traits, heat (+20% each), ULTRA (×1.75) and HUNTED (×1.3) multiply each pickup.
- **Target:** a weak 15-minute run brings about 80 scrap, a strong extraction run a few hundred. Upgrades start at 40 to 150 and every purchase makes all of them pricier, so a normal run buys about one.

## Between runs

- **Upgrades (scrap):** hull, damage, magnet, engine tune, repair kit, plating, luck, cooldown, greed, headlights, rerolls, Yard Favours, Workshop Bench and Second Wind. Most unlock through achievements.
- **Race prestige:** 5 levels per race (`PREST`).
  - **XP:** each run gives the race you drove seconds ÷ 6, +40 for extraction and +15 per colossus, ×1.5 on ULTRA. Retiring a pilot adds 80 + 40 per veteran star.
  - **Cost:** a level needs 300 / 700 / 1,200 / 1,800 / 2,500 XP, 250 / 600 / 1,100 / 1,800 / 2,700 scrap and 1 / 1 / 2 / 2 / 3 Brood Eggs.
  - **Odds:** the scrapyard ranks shift from 60 / 30 / 10 / 0 / 0 % (Junk to Legendary) at level 0 to 20 / 45 / 27 / 6.5 / 1.5 % at level 5.
- **Achievements** unlock parts, weapons, ammo belts, radar, rerolls, banish, the workshop and the next world.
- **Workshop:** pre-load non-weapon parts per chassis with credits.
- **Veterans and lineage:** every pilot is recorded. Survivors can be taken out again as veterans.
- **Gone in 0.5:** Vat Marks. Old saves get 30 scrap per mark, and the two mark perks became scrap upgrades.

## Look and text

- **Style:** sunset synthwave by day, a glowing marsh at night.
- **Little text:** the HUD shows the hull, speed in km/h, weapons, passives, kills, scrap, the timer and the wave. Menus stay short.
- **Light:** headlights only at dusk and night.
- **Hillshade:** shades the ground by default; `?flat` turns it off.

## Flags and tests

- `?drive=legacy`: the 0.4 handling.
- `?flat`: no hillshade.
- `?worlds`: every world open, for testing.
- `tools/test/drive.mjs [--quick] [--json out] [--only chassis] [--model v2|legacy] [--set key=value]`: needs `PLAYWRIGHT_CORE` pointing at a playwright-core install and a local Chrome.
