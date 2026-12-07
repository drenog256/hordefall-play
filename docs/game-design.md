# HORDEFALL: game design notes

State of version 0.12.3. These notes describe what the game does and why. The exact numbers live in `index.html`; the names in `code` point to them.

## The feel we are after

Early Vampire Survivors, on wheels. You start squishy and do not know what to do yet. There is a lot to find out, progress is slow and money is scarce, so every small gain matters. A run is tight and a bit frightening: standing still gets you killed, and no single weapon carries a run. The game explains little. The player finds things out.

## The story

HORDEFALL shares its world with VATBORN. The seedship Ω-7 drifts between the stars with no captain and no crew and breeds orcs in its vats. What the vats get wrong is flushed onto the worlds below: the Spill, the horde. Ω-7 drops pilots into it in machines bolted together from scrap, and the Overseer watches to see who comes back.

- **Prologue** (`PROP`, `openPrologue`, `PROART`): five short pages after the first tap on the start screen (`M.pro` remembers it was seen). Each page has a live canvas picture drawn from the game's own art (`vatAt`, `drumAt`, `scrapAt`, `bake`, `drawShip`, `drawVehicleCard`) and one or two lines that type out. Tap/ENTER completes the line, then turns the page; SKIP/ESC leaves. ▶ PROLOGUE in HOW TO PLAY replays it and returns there.
- The text stays short and dark, in line with the rest: no names, no lore dump, the player finds out the rest.

## A run

- **15 minutes** (`RUN_END = 900`). One wave per minute, each with a name (`WAVES`). On phones a short call announces each wave.
- **Day and night.** Dusk starts at 06:00 and full night falls at 09:00, both 30 s earlier per heat level. At night aimed weapons only hit what is lit: headlights, flares, glowing spores, acid, burning oil drums.
- **Vat colossi** arrive at 04:00, 08:00 and 12:00 (`COLOSSI`). Each drops a hoard crate, scrap and, half the time, a Brood Egg (always from 11:30 on). On the seedship the Overseer wakes at 10:00 instead of the third colossus. Health 3,400 × 0.6 × `G.hpMul` × 1, 0.85 and 0.7 for the first, second and third (about 5.3k, 9.5k and 13.8k in the wastes), so every colossus stays below the Overseer. Damage 24 × `G.dmgMul`; every 3.3 s within 720 px it stomps a shock ring out to 330 px (90% of its damage) and three sludgelings crawl out. Until 0.12.2 each colossus had +90% health on top of the horde's growth, so the third had about 73k, five times the Overseer.
- **Extraction.** At 15:00 a dropship lands nearby (6 s), then you hold 3 s in its zone; the FASTER EXTRACTION upgrade (`SHOP.fastx`, 3 levels, opens with the first extraction) runs both +25% per level (`G.extSpd`). Drive into its zone and hold on to be lifted out. A survivor can then stay in service (veteran star, higher rank, more heat) or retire (heirloom trait for the next scrapyard roll, prestige for the race).
- **The end** (`riftUpdate`, `openEnding`, `drawBeach`): no dropship comes to the seedship. When the Overseer dies there, a rift tears open where it fell. It swallows the horde, pulls the machine in (no damage from then on) and drops the pilot on a beach somewhere no one has been: green headland with tree ferns and a pohutukawa, snowy alps, a sea stack, a turquoise bay at golden hour. A few lines fade in, then the credits roll slowly (the crew get random job titles each time), then the results show AT PEACE. Hidden achievement AT PEACE (+2 Brood Eggs).
- **After a run** the results lead back to the menu (ENTER); the scrapyard is a second button (Y). Every menu screen has a big BACK TO THE MENU button, and the scrap counter opens the upgrades.
- **Death** ends the pilot. The pilot joins the lineage either way. The machine explodes and burns out in slow motion (`startDeath`, `dieUpdate`), the music sinks under a low-pass filter, and the results fade in after about 3 s. Under a quarter hull the music muffles and a heartbeat plays (`lowHpUpdate`).

## Worlds (`WORLDS`, `WDEF`)

Every world has the same run: 15 minutes, dusk at 06:00, night at 09:00, colossi and a dropship at 15:00. The ground is generated per 512 px chunk from the position, so a world looks the same every run.

| World | Look | Opens when | Enemy health | Scrap |
|---|---|---|---|---|
| Mal-Bago | sand, salt flats, red canyons, scrap fields, winding roads, mud | from the start | ×1 | ×1 |
| Old Haven | a ruined city on a street grid | you reach the dropship on Mal-Bago | ×1.12 | ×1.2 |
| Thornwood | an old forest with dirt trails and bogs | you reach the dropship in Old Haven | ×1.25 | ×1.4 |
| Seedship Ω-7 | vat decks on a corridor grid | you reach the dropship in Thornwood | ×1.4 | ×1.6 |

- **Unlocks** are the achievements EXTRACTED (Mal-Bago), CITY LIGHTS (Old Haven) and DEEP ROOTS (Thornwood). Extractions are counted per world (`M.wext`), and so is the best time (`M.wbest`). Saves from before 0.7 count their old extractions as Mal-Bago ones. `?worlds` opens every world for testing.
- **Old Haven:**
  - **Streets** run along every chunk edge, 92 px wide plus sidewalks, and every third one is a 140 px avenue. Each chunk is one block: a tower, two or four buildings with alleys of about 60 to 85 px between them, a park, a car lot (now and then a garage), or a ruin with rubble. The four blocks around the start are a plaza.
  - **Buildings** are boxes: they collide as rectangles with rounded corners (`cpt`), and their roofs sit a little above the footprint with the street face showing below. They are drawn as shapes every frame, not as sprites, to save memory on phones.
  - **At night,** lit windows and neon on the roofs glow. Neon lights up the street below it. About half the street lamps work, and some of them flicker. Wrecks stand at the curb.
- **Thornwood:**
  - **Biomes:** glades (open, flowers), woods, deep woods (trees closer together) and bogs (mud pools, dead trees).
  - **Obstacles:** trees keep a gap a machine fits through, and a few are mossy rocks and fallen logs. Ogres smash trees, logs and planters like rocks.
  - **At night,** firefly swarms drift about and light up the ground around them.
- **Seedship Ω-7** (`shipBlock`, `shipChunk`, `drawShipChunk`):
  - **Corridors** (`drawShipHalls`, `shipLeds`) on the city's grid, drawn as a ship: bulkhead walls with pipes and flanges, hazard trim (`hazPat`), steel deck plates, grated junctions with a turning vent fan and blast-door rails, and cyan guide lights running down the middle (they glow in the blackout).
  - **Blocks:** a landing bay around the start, breeding vats in rows joined by feed pipes (some broken, leaking acid), pillar halls, cargo bays with containers (now and then a garage), machinery, reactors ringed by pillars, windows (glass floor over stars and now and then a planet), **cryo pods** with sleepers (some empty, some broken), **spore gardens** with glowing beds, and **flesh** decks with growths, some with an eye.
  - **The Spill creeps** (`creep`, `drawCreep`): soft blobs with veins and breathing pustules on the floor, around broken vats and pods, everywhere on flesh decks, and more often farther from the start. Floor only, nothing to hit.
  - **At night,** red emergency lamps sit on the corners (some dead, some flickering), the vats and spore beds glow green, the pods and reactors cyan, the growths and pustules pink.
  - **The Overseer** (`spawnOverseer`, `ovUpdate`, `drawOverseer`) wakes at 10:00 (`G.ovAt`). Health 3,400 × 0.6 × `G.hpMul` (about 21k at 10:00). It hovers on an orbit about 265 px from you and ignores walls. Attacks, picked at random without repeating:
    - gaze beam: a dashed warning line, then a sweeping beam, two beams in the last third
    - tentacle slams: 4 to 8 marked circles, the first on where you are going
    - eye bolts: rings of 16 to 24, one more ring per phase
    - the vats open: drones and wardens appear, and its eye shuts (damage ×0.15)
    - tractor pull: from phase 2
  - **Phases** at 66% and 33% health make it faster and call a wave. Aimed weapons favour it in range (`nearest`), and shots aimed at it fly over the horde and the walls. The kill drops a hoard crate, 4× colossus scrap and two eggs, and starts the extraction.
- **World enemies** (`WFAM`): each world adds two types to the families, weighted up over the run. Elites can be world types too.

  | Enemy | World | Health | Trait |
  |---|---|---|---|
  | Gutter hound | Old Haven, seedship | 30 | lunges when close |
  | Spitter | Old Haven | 52 | keeps its distance, spits acid (8) |
  | Spore moth | Thornwood | 26 | flies over everything, glows |
  | Barkback | Thornwood | 150 | takes half damage unless it burns |
  | Vat drone | seedship | 40 | flies, shoots bolts (7) |
  | Warden | seedship | 170 | armor 40%, charges |

  Enemy shots (`EB`) are stopped by walls and rocks and can hit the tow crate.
- **Strains** (`STRAIN`, `WSTRAIN`, `strainRoll`): some ordinary enemies come in another colour with marks on them. Mal-Bago has two, every later world adds its own. Elites and bosses never do. The strain multiplies health, damage (contact and shots), speed and XP:

  | Strain | Look | Health | Damage | Speed | XP | From |
  |---|---|---|---|---|---|---|
  | Blooded | red, three slashes | ×1 | ×1.4 | ×1.05 | ×1.25 | Mal-Bago |
  | Boneclad | pale, bone plates | ×1.6 | ×1 | ×0.92 | ×1.3 | Mal-Bago |
  | Feral | orange, tiger stripes | ×1.1 | ×1.2 | ×1.18 | ×1.3 | Old Haven |
  | Mossback | green, moss patches | ×1.35 | ×1.2 | ×0.96 | ×1.4 | Thornwood |
  | Vat-bred | violet, yellow spots (they glow at night) | ×1.45 | ×1.3 | ×1 | ×1.6 | seedship |

  The share: Mal-Bago from 01:00, growing to 30% at 15:00; Old Haven 10% → 36%, Thornwood 14% → 42%, seedship 18% → 48%. The world's own strain is the most common one. The strain sprites (`bakeStrains`) are baked at the start of a run, only for that world's strains and enemy types (a few ms), with the marks drawn through the creature's silhouette (`strainDecal`).
- **Spawning:** enemies, drums, crates and the dropship zone never appear inside a building or tree. In the city and on the ship the dropship lands on a crossing.

## Machines

- **Four races, nine chassis.** Orcs: buggy, hauler (wheels), crawler (treads). Goblins: kart (wheels), crab (legs). Lizardfolk: skimmer, dart (hover). Ogres: walker (legs), fortress (treads). Orcs are free; the others cost 150, 400 and 900 scrap.
- **Generated in the scrapyard.** Three offers per visit, rolled from trade-off traits and ranked Junk to Legendary. The rank odds depend on the race's prestige (see below).
- **Grid building.** Parts from crates are puzzle pieces on the chassis grid. Once you drive on, they are welded in place. Roadside garages let you rearrange for scrap.
- **Fitting, after EVE Online** (`FIT`, `CHFIT`, `RKFIT`, `CELLPG`, `CPUTF`, `LVFIT`): every machine has a **powergrid** (MW) and a **CPU** (TF). Each weapon, light and gadget needs some of both, for example turret 3 MW / 1 TF, tesla 5 / 2, rockets 4 / 3, railgun 6 / 3, drones 2 / 3, scrap finder 0 / 2, bulkhead 1 / 1, bubble shield 2 / 2, laser sight 0 / 2. Armor, tanks, engines and ammo belts need nothing.
  - **Output:** the chassis gives a base (ogres are grid-rich and CPU-poor, goblins and lizardfolk the other way round: buggy 8 / 5, kart 6 / 7, skimmer 7 / 8, fortress 11 / 4), the rank adds up to +4 MW / +2 TF, and every 5 levels in a run adds +2 MW / +1 TF (`G.pwB`). A **Power Cell** adds 4 / 5 / 6 MW by rarity (weight 6, takes 1.8× damage); a **Co-Processor** adds 2 / 3 / 4 TF (one cell, fragile). Crates offer the one you lack.
  - **Online and offline:** parts go online in the order they were bolted on. One that does not fit stays offline and says what it lacks (`fitWhy`: "needs 5 MW, 1 free"). The garage shows both bars, with the held part as a preview (red if it will not fit), and a FITTING list where every part can be switched offline by hand to free its share. Switching a part back on puts it last in line, so it never knocks another part off. Every starting machine fits its kit.
- **Starter weapons** (`STARTW`, `kitFor`): each race has a pool, each yard offer rolls one weapon from the unlocked ones, and the kit around it depends on the race.
- **Tow crate** (`G.tow`, `TOWD`, `towUpdate`): spare parts ride in a crate on a rope behind the machine, packed on a small grid. It has HP, enemies and shots wear it down, and when it breaks the parts are lost. Its load adds weight and costs up to 30% acceleration. Dropping it in the garage gives XP. The TOW CRATE upgrade grows it from 2×2 (50 HP) to 4×3 (150 HP); the last level is a trunk inside the machine.
- **Crates are slot machines** (`renderCrate`, `slotStart`, `slotPay`): three reels spin through unlocked parts and stop one by one (0.95 s, then every 0.4 s) on the offered parts; then the scrap window lands. Tap or any key stops them at once and pays the same.
  - **Scrap tiers** (`CTIER`, `CBAG`, `crateScrap`): a shuffle bag of 20 kept in the save (`M.cbag`): 11 SCRAP, 5 NICE, 3 BIG, 1 JACKPOT. Elite crates pay at least NICE, hoards at least BIG. Multiplied by `scrapMul`.
- **Fusions** (`EVO`): two weapons at level 8, both powered and side by side, can fuse. The next supply crate then offers it 65% of the time (always after a miss) with an animation. Acid Mines, Arc Cannon, Napalm Pod and Tremor Ram. Fused parts glow and get a star in the HUD.
- **Looks.** In the game and on the scrapyard cards, parts are drawn as hardware on mounts: plates whose rim stands proud of the hull, gun heads that turn toward their target (turret, rail, tesla, rocket pod, searchlight), a plow blade and flamer nozzle past the nose, a mine hatch at the tail, engines with exhaust pipes that smoke under throttle. The hull has chamfered corners, a bevel lit from the top left, panel seams, wheel arches or track skirts or leg joints, tail lights and a rear bumper, and a grille when the nose is bare. The garage keeps the plain coloured tiles so the grid stays readable.

## Driving (the v2 model, `DRIVE`)

- **Fixed 120 Hz physics substeps**, drawn interpolated.
- **Pull-away:** each chassis has its own pull (`CHASSIS[].pull`): how hard it accelerates, apart from top speed and brakes. Time to 90% of top speed on flat ground runs from about 1 s (crab) to 2.7 s (fortress). Roads give +8% top speed.
- **Wheels:** a tire model with grip that can break into a slide, plus a driver layer. They pull strongly from a stop and ease off toward top speed. The driver brakes into tight corners, commits to a U-turn direction and backs out when pinned.
- **Treads:** skid steering, can pivot on the spot, pull hard from a standstill, mud hurts less.
- **Hover:** thrust along the heading that spools up with a lag, capped side grip, so it drifts in fast turns and ignores mud.
- **Legs** (`legSub`): the body turns toward the stick, quicker when slow, and the machine walks where the body points, so it never slides. A hard turn slows the walk; past about 100° it turns almost on the spot (no walking backwards into a turn). A shove knocks it aside for a moment, then the feet grip again. On keys, S walks backwards slowly. Ogres wade through mud. The crab turns a 90° corner in under 0.4 s, the walker in about 0.6 s.
- **Collisions:** the machine is three circles along its axis. Rock contacts give an impulse at the contact point, so a clipped corner spins you. Enemies have a small mass, and crowds slow and nudge you.
- **Mud** is a depth field from 0 to 1. The slowdown comes from grip and drag, not a speed cap.
- **Hills:** a heightfield shades the ground (hillshade, lit from the top left). Slopes do not change the driving yet. When they do, check the slope force: with the softer pull, the test slope (.15) slows a fortress to about 27 px/s.
- **Controls:** the touch stick appears where the thumb lands and stays there. It only follows a thumb that wanders more than 2.6 ring widths away. Its angle is smoothed near the centre. Desktop keys are car-style by default, with map-style in Options.
- **Legacy model:** the 0.4 handling stays available as `?drive=legacy` for comparison.
- **Test:** `tools/test/drive.mjs` measures every chassis in both models.

## Fighting

- **Weapons fire on their own:** Twin Turret, Tesla Coil, Rocket Pod, Acid Sprayer, Drone Bay, Ram Plow, Flamer, Mine Layer, Railgun and Thumper. The **Scrap Finder** is a gadget in a weapon slot: no damage, but +2.5% scrap per level (value and kill drops), oil drums and vats turn up a little more often, and a ping every few seconds marks the nearest drum or vat with a gold arrow. Level-ups offer new weapons and weapon levels (up to 6 weapons), plus passive items.
- **Gadgets** (`gadget: true` in `WPN`) take a weapon slot, level up to 8 like weapons and show as NEW GADGET / GADGET on the cards. Besides the Scrap Finder:
  - **Bulkhead** (`bulk`, 2 cells, heavy): +20% of the machine's max hull per level, up to +160% (`hullSync`). Gained hull comes repaired; if the part goes offline the bonus goes and the hull is only capped.
  - **Bubble Shield** (`bubble`, 1 cell): while charged, the next hit of any kind is swallowed and the machine is untouchable for 1.5 s (2.0 s at level 8). Then it recharges in 36 s (29 s at level 8, 3 s less per extra shield). Its HUD box dims while it recharges (`bubblePop`).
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
- **Passive items** show with their level under the weapons: Overcharge, Coolant Loop, Wide Load, Reinforced Hull, Auto-Repair (+0.6 hull per second per level), Tractor Field, Blast Plating, Slow Burn and Lucky Dice.
- **The horde:** sludgelings (20 HP), husks (44), bloats (66, split on death), bog trolls (196, regenerate), droplets (10) and sporelings (43, glow at night), plus the world types (see Worlds). Health grows over the run (`G.hpMul`). Part of the horde comes as a **strain** (see Worlds). How many there are at once is fixed by the game (`ECAP`: 1,500 on touch screens, 3,000 elsewhere).
- **How they come at you:** each enemy has a role. Some chase you, some aim where you will be, and some come round the side. Each one sways a little, so the horde spreads out instead of trailing you as one blob. Enemies left behind off-screen while you drive away come back from around you, often from ahead. Elites are bigger and drop crates, every other one or every one when HUNTED.
- **XP shards** are blue, and the pickup range starts small.

## Traps (`TRAPS`, `TRAPK`, `TRAPUP`)

Things the world leaves lying about. You set one off by driving through it, and it only ever hurts the horde, never you. It is a positional tool: it pays to lead the horde over a trap. Damage scales with the horde's health growth (`G.hpMul`), so traps stay useful all run.

- **Spawning:** one about every 21 s (every 15 s at night), 520 to 860 px away and more often ahead of you, at most 4 at once, at least 320 px apart and never on the landing zone. Which one is drawn by weight per world (fewer of a kind that is already there). A trap goes when you are 2,600 px away, or after 140 s unused while you are not near it, so others can turn up.

| Trap | Worlds | When | Drive through it and | Then |
|---|---|---|---|---|
| Powder keg | all | always | it is kicked away the way you pushed it, fuse burning (1.35 s), and blows up: 150 px, 85 × health growth at the centre, half at the edge, big knockback. Kegs in the blast go off too, drums in it spill their scrap, vats crack | gone |
| Blade wheel | all | always | two saw arms (100 px) sweep round the hub for 7 s; each blade cuts every enemy once per pass (24 ×) | rests 15 s |
| Fire vent | wastes, seedship | always | flames burst out to 112 px for 3 s (4.5 s at night): 7 × four times a second and sets them burning | rests 11 s |
| Thorn snare | forest | always | thorns burst out to 126 px: 22 ×, then for 3.5 s they hold the horde almost still (`E.rt`) and cut 2 × four times a second (not colossi) | rests 16 s |
| Shock pylon | city, seedship | night only | for 6 s, three times a second, lightning hits the 3 nearest enemies within 280 px (22 ×) and jumps on to one more each (half) | rests 16 s |
| Lure beacon | all | night only | it wails and flashes for 8 s, and the horde within 640 px goes for it instead of you (not colossi), until they tear it down | gone |
| Safe spot | all | from 1:15 | a ring wall (126 px) goes up for 12 s. Enemies inside are thrown out; nothing gets in (`trapWalls`), touches you through it or shoots through it, colossus stomps hit the wall instead. The horde chews it (380 × damage growth), and behind it the hull mends 2.5 per second | gone |

- **Look:** each trap shows a pulsing ring while it is ready and its reach is marked on the ground (scratches, scorch, brambles, sockets). Recharging ones show a red lamp or a shrunken pod. At night they glow, so you find them in the dark.
- **Count:** trap kills count per run (`G.trapKills`) and in total (`M.trapKills`); 300 unlock the hidden LET THE WORLD DO IT (+1 Brood Egg). The developer pause menu has TRAP, which puts the next trap of this world in front of you.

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
| Supply / elite / hoard crate | the slot machine: SCRAP 3, NICE 6, BIG 12, JACKPOT 30 (×0.85 to 1.2) |
| Oil drum (ram it) | one pickup: bolt 50 : gear 10 : big gear 1 |
| Vat (shoot or ram it) | a bolt per crack (two cracks), then one pickup: bolt 40 : gear 14 : big gear 1 |
| Extraction | 50 from the dropship |

- **Oil drums** turn up around the player every 10 to 18 s, at most 5 at a time, 520 to 900 px away. They are the main source, like the braziers in Vampire Survivors. At night they burn and light the area.
- **Vats** (`VATS`, `VATV`): glass breeding tanks from VATBORN, about every 40 s (twice as often and one more at a time on the seedship), at most 2. Shots and blasts crack them; ramming or breaking one spills scrap, a brine puddle that burns the horde, and 30% of the time whatever was growing inside. They glow green at night.
- **Bonuses:** Greed, vehicle traits, heat (+20% each), ULTRA (×1.75), HUNTED (×1.3) and the Scrap Finder multiply each pickup.
- **Scrap info** (`openScrapInfo`, `#scrapinfo`): a page that says what scrap is and lists the sources above with small pictures. It opens with the **?** next to every scrap counter in the menus and from HOW TO PLAY, and once by itself (`M.tipScrap`, `tipCheck`): in the menu after the first run, or on the first visit to UPGRADES.
- **Target:** a weak 15-minute run brings about 80 scrap, a strong extraction run a few hundred. Upgrades start at 40 to 150 and every purchase makes all of them pricier, so a normal run buys about one.

## Between runs

- **Upgrades (scrap):** hull, damage, magnet, engine tune, repair kit, plating, luck, cooldown, greed, headlights, rerolls, Yard Favours, Workshop Bench and Second Wind. Most unlock through achievements.
- **Race prestige:** 5 levels per race (`PREST`).
  - **XP:** each run gives the race you drove seconds ÷ 6, +40 for extraction and +15 per colossus, ×1.5 on ULTRA. Retiring a pilot adds 80 + 40 per veteran star.
  - **Cost:** a level needs 300 / 700 / 1,200 / 1,800 / 2,500 XP, 250 / 600 / 1,100 / 1,800 / 2,700 scrap and 1 / 1 / 2 / 2 / 3 Brood Eggs.
  - **Odds:** the scrapyard ranks shift from 60 / 30 / 10 / 0 / 0 % (Junk to Legendary) at level 0 to 20 / 45 / 27 / 6.5 / 1.5 % at level 5.
  - **Fair dice** (`fairPick`, `M.ydice`): each rank gains credit at its odds every roll, the roll is weighted by the credit owed and the winner pays 1 back. Same long-run odds as plain dice, much shorter droughts (base odds: longest wait for Rare about 19 yards instead of about 90; longest Junk streak 5 instead of 19).
- **Achievements** unlock parts, weapons, ammo belts, radar, rerolls, banish, the workshop and the next world. Seven are hidden (`hid`) and show as ??? until earned.
- **Developer menu** (`DEV`, `DEVA`), behind a faint DEVELOPER link at the bottom of the Options opened from the menu. The link opens a popover first (`devPop`, `DEV_JOKES`) that asks, with a joke, whether you want to cheat; a yes (`DEV_OK`) counts until the page reloads. The menu has: scrap, eggs, unlocks, maxed upgrades, god mode, a start time and an XP multiplier, plus run cheats in the pause menu. It changes the save.
- **Workshop:** pre-load non-weapon parts per chassis with credits.
- **Veterans and lineage:** every pilot is recorded. Survivors can be taken out again as veterans. A tap on a pilot in the lineage opens their profile (portrait, the machine drawn with its parts as it was at the end (`carRec`), world, time, kills, cause, a short epitaph). Fallen pilots have a quiet "press to pay respect" (or F): a candle stays by their name, and the first time unlocks the hidden LEST WE FORGET (+500 scrap).
- **Gone in 0.5:** Vat Marks. Old saves get 30 scrap per mark, and the two mark perks became scrap upgrades.

## Look and text

- **Style:** sunset synthwave by day, a glowing marsh at night.
- **Little text:** the HUD shows the hull, speed in km/h, weapons, passives, kills, scrap, the timer and the wave. Menus stay short.
- **Light:** headlights only at dusk and night.
- **Hillshade:** shades the ground by default; `?flat` turns it off.
- **Skid marks** (`softAt`, `RUTS`): wheels and treads mark sand, salt, forest floor and grass; the tow crate leaves drag marks.
- **Phones:** the camera zoom is fixed (a little closer than on desktop), the HUD is drawn at 84%, and the page never zooms. In the garage the held part shows as a ghost you drag; the cell size only changes with the screen width.

## Sound

- **Loading the world** (`prewarm`, `getChunk`, `obsSprite`, `shadeMap`): chunks just off screen (plus 0.9 s of travel ahead) get their obstacle images and hillshade maps each frame, nearest first, at most 2 images, 4 maps and ~2 ms per frame. Caches drop the least recently seen entries a few at a time (`DECO_MAX` 420 chunks, `OSPR_MAX` 360 images) instead of emptying at once. Obstacle images are recycled through a pool by 64px size class (`poolGet`/`poolPut`); hillshade maps share one atlas of 34px slots with a copied 1px edge (`SHA`). Making new canvases is what costs on phones, so steady driving makes almost none. The HUD writes to the page only when a value changed (`setW`, `setT`), and the FPS counter shows the slowest frame of the last 2 s.
- **Start screen** (`bootScreen`, `bootGo`): an opaque screen of its own (night sky, stars, a moving grid floor, scanlines). A boot log types while the letters of HORDEFALL fall in one by one (`ldrop`), then TAP TO START. The tap is the gesture browsers need before any sound: it plays the boot sound, the letters jump with a flash, and the screen fades to the menu, whose list slides in (`.hub.hin`). The audio context is created when the screen opens, so where the browser allows sound without a gesture the music and the letter thuds (`AU.letter`) start at once. The logo size follows the container (`cqi`), so it always fits. Automated browsers skip the screen (`?boot` shows it).
- **iPhone silent switch** (`AU.session`, `silentWav`): while the game's sound is on (`AU.soundOn`) the page asks for "playback" and keeps a silent loop running, so it plays over the switch; muted, it goes back to "ambient".
- **Music** (`TH`): original and made in code, in minor keys. A theme for the menus, one per world, a night version of each, one for the Overseer and a slow, bittersweet one for the beach at the end (with the surf rising and falling). Each has its tempo, four chords, a drum pattern and a lead line generated from its chords (`mkLead`). Since 0.10 the world themes are slower (wastes 94, city 98, forest 82, ship 112 bpm), Aeolian without the bright dominant chords, with half-time drums (patterns 8 and 9) and a choir by day; the boss theme is unchanged. Themes change on a bar line.
- **Under the music:** wind, city rumble, leaves or the ship's hum, and at night a siren, crickets or alarms.
- **Sounds** for every new enemy and every Overseer move. When the hull breaks the music sinks under a low-pass filter.

## Flags and tests

- `?drive=legacy`: the 0.4 handling.
- `?flat`: no hillshade.
- `?worlds`: every world open, for testing.
- `tools/test/drive.mjs [--quick] [--json out] [--only chassis] [--model v2|legacy] [--set key=value]`: needs `PLAYWRIGHT_CORE` pointing at a playwright-core install and a local Chrome.
