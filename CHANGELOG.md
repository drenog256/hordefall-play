# Changelog

All notable changes to HORDEFALL. Play the latest version at https://drenog256.github.io/hordefall-play/

## 0.12.3 (2026-12-07)

- **Vat colossi are much weaker.** Their health grew twice: with the horde over the run and again by +90% per colossus, so the second had twice and the third almost five times the Overseer's health. Now they only grow with the horde, and later ones get a smaller share: about 5,300, 9,500 and 13,800 health in the wastes (before 10,100, 31,300 and 72,800). Every colossus is now weaker than the Overseer.
- **Colossus stomps and hits do 20% less damage** (24 instead of 30, the Overseer has 26).
- **Credits:** Teebeidl, Der Onkel, Das Ghetto, Bank am Fluss and RPP join the crew.

## 0.12.2 (2026-12-07)

- **Fixed: no music, only clicking.** Since 0.12.0 the ticking fuse of the powder keg had the same name in the sound code as the music clock. The fuse won, so the game clicked every few hundredths of a second instead of playing its music. The music and the world sounds are back, and the fuse still ticks.

## 0.12.1 (2026-12-07)

- **Fixed: the crashed pods in the wastes were invisible walls.** Since 0.10.0 the seedship's small stasis pods and the big crashed pod landmark in the wastes shared a name, so the landmark was drawn as a small capsule while its full size still blocked you. It looks like a crashed pod again (a steel disc with portholes, debris and a green spill) and you bump into what you see.
- **Fixed:** the stone pillars on the salt flats were drawn as seedship steel columns, cut off at the top. They are stone blocks again.

## 0.12.0 (2026-12-07)

Traps: things the world leaves lying about. Drive through one and it goes off. They only hurt the horde.

- **Everywhere:**
  - **Powder keg:** drive into it and it flies off the way you pushed it, fuse burning, then blows up. Kick it into the horde. Kegs in the blast go off too, and drums in it spill their scrap.
  - **Blade wheel:** drive over the hub and two saw arms sweep around it for 7 s, then it rests and can be used again.
  - **Safe spot:** drive onto the plate and a ring wall goes up around it for 12 s. The horde cannot get in, cannot touch you through it and its shots break on it. It falls early if the horde chews through it. Behind it the hull mends a little.
- **By world:** **fire vents** in the wastes and on the seedship (the ground bursts into flame and sets the horde burning, longer at night), **thorn snares** in the forest (thorns burst out, cut and hold the horde almost still).
- **Only at night:** **shock pylons** in the city and on the seedship (lightning into the horde around them for 6 s) and **lure beacons** everywhere (they wail and flash, and the horde near them goes for the beacon instead of you until it is torn down).
- Ready traps show a pulsing ring and their reach on the ground; at night they glow. One turns up about every 21 s (more often at night), at most 4 at once.
- A hidden achievement for trap kills. HOW TO PLAY has one line on traps. Developer pause menu: TRAP puts the next trap of the world in front of you.

## 0.11.1 (2026-12-07)

A short prologue for new pilots, and a page that explains scrap.

- **Prologue:** the first time you start the game, the tap on the start screen leads into five short pages before the menu: the seedship Ω-7, the vats, the Spill, the drop and the Overseer. Each has its own animated picture made from the game's own art (vats, creatures, drums, scrap, the dropship, a machine). Tap or ENTER finishes the line, the next one turns the page; SKIP (ESC) goes straight to the menu. It shows only once; ▶ PROLOGUE in HOW TO PLAY plays it again.
- **What is scrap?** A page that says what scrap is (the one currency, yours to keep even if you die, spent on upgrades) and where it comes from: the horde, oil drums, glass vats, crates, colossi and the dropship, each with a small picture. It opens with the **?** next to the scrap counter in the menus and with WHAT IS SCRAP? in HOW TO PLAY. It also shows once by itself: in the menu after your first run, or the first time you open UPGRADES.

## 0.11.0 (2026-12-07)

Two new gadgets, stronger repairs, and the horde comes in colours.

- **Auto-Repair is twice as strong:** +0.6 hull per second per level (was 0.3), up to +3.0 at level 5. The **Repair Kit** upgrade too: +0.3 per level (was 0.15).
- **New gadget: BULKHEAD.** Steel ribs through the frame: +20% max hull per level, up to +160% at level 8. Two cells and heavy. The extra hull comes repaired when you take a level.
- **New gadget: BUBBLE SHIELD.** The first hit pops a bubble: you are untouchable for 1.5 s, then it needs 36 s to recharge. Levels make the bubble last longer (2.0 s at level 8) and recharge faster (29 s). Its box in the HUD dims while it recharges.
- Gadgets say NEW GADGET / GADGET on the level-up cards now, the Scrap Finder too. Both new ones can turn up in crates and as level-up cards from the start.
- **Strains:** part of the horde now comes in other colours with marks on them, and each colour means something:
  - **Blooded** (red, slashes): hit 40% harder.
  - **Boneclad** (pale, bone plates): 60% more health, a little slower.
  - **Feral** (orange, tiger stripes): faster and a bit tougher. From Old Haven on.
  - **Mossback** (green, moss): tougher and harder hitting. From Thornwood on.
  - **Vat-bred** (violet, glowing spots): the toughest. Only on the seedship.
  On Mal-Bago they start after the first minute and make up to 30% of the horde by the end; later worlds have more of them from the start (up to 48% on the seedship). They give more XP. Elites and bosses stay as they are. At night the marks light up so you can still tell them apart.

## 0.10.4 (2026-12-07)

Smoother driving on phones: the world now loads ahead of you instead of in jolts.

- **The world loads ahead of the car.** The ground just off screen, more of it in the direction you drive, is prepared a little every frame (at most 2 obstacle images and 4 hillshade maps, about 2 ms), nearest first. By the time it scrolls in there is nothing left to make.
- **No more "throw everything away" moments.** When the image cache for rocks, wrecks and ship objects was full (260 images), it was emptied at once and the next frame had to redraw everything on screen: a hitch every few seconds to half a minute of driving. Now only the images not seen for longest are dropped, a few at a time. The same for the terrain itself (it used to reset at 700 chunks, which also brought back destroyed obstacles right next to you).
- **Images are recycled.** Making a new image is the expensive part on phones. Dropped obstacle images go back into a pool and are reused; after the first minute of a run almost none are made any more. The hillshade of all chunks now lives in one shared image instead of two new little ones per chunk.
- **The HUD only changes the page when a value changed.** The speed, hull and XP bars used to be rewritten every frame.
- The FPS counter (Options, or F3) now also shows the **slowest frame** of the last 2 seconds, to spot stutters.
- In a test drive over 40 s (very fast), new images went from 815 to 411 in Mal-Bago and from 1,144 to 470 on the seedship, at most 2 in one frame instead of up to 21. Over two minutes at normal speed it was 344, then 57, then 1 per 40 s. The picture is the same as before.

## 0.10.3 (2026-12-07)

- **The cheats are tucked away.** The developer menu is now only a faint DEVELOPER link at the very bottom of Options (opened from the menu). Tapping it opens a small popover first: the cheats are only for developing and testing, are you sure you want to cheat your way through the game? With a joke, and the choice between NO, I'LL EARN IT and YES, NO SHAME. A yes counts until the page is reloaded.

## 0.10.2 (2026-12-07)

- **The start screen is a screen of its own** now, not a see-through layer over the menu: a night sky with stars, a moving grid floor and scanlines.
- **The name falls in letter by letter** while the boot log types, lands with a shake, and jumps once with a flash when you tap.
- Fix: on wide windows the name was cut off ("HORDEFA"). It now always fits, from small phones to big screens.
- **Sound on the tap:** the tap plays the start sound and the menu music right away, and the menu slides in. Where the browser already allows sound without a tap (for example an installed app on Android or desktop), the music and the letter thuds start at once.
- Keys pressed while the screen fades out no longer reach the menu behind it.

## 0.10.1 (2026-12-07)

- **Start screen**, as in VATBORN: a short boot log while the game loads, then TAP TO START (or click / any key). Browsers only allow sound after a tap, so that tap now starts the menu music right away, instead of the first button you happen to press.
- **iPhone silent switch:** while the game's sound is on, the music and effects play even with the switch on silent, on every iOS version (the playback request, plus a silent loop for older iOS and home-screen apps). Mute the game, or turn music off with the effects at zero, and the switch rules again and other apps' music is left alone.
- **Sound button in the main menu**, at the top next to the scrap counter. M still works on a keyboard.
- **Damage numbers** are on by default, and switched on once for everyone (Options turns them off again).
- **Crate arrows** at the screen edge are always there now, not only with Radar I, and half see-through so they don't pull the eye. Radar I adds arrows to bosses and the Scrap Finder's ping, with distances.
- **New upgrade: FASTER EXTRACTION**, 3 levels, opens with your first extraction. Each level makes the dropship land and lift you off 25% faster (9 s → 7.2 → 6 → 5.1 s).
- Fix: the scrap counter in the main menu could not be tapped (the title lay over it).

## 0.10.0 (2026-12-07)

### Crates are slot machines
- Opening a crate spins three reels through parts and gadgets. They stop one by one on what you are offered, and a scrap window lands on what the crate pays: SCRAP, NICE, BIG or JACKPOT. Tap or press any key to stop the reels at once (it pays the same).
- Scrap now comes from the crate itself, in tiers drawn from a **shuffle bag of 20 crates** kept in your save: 11 small, 5 nice, 3 big and 1 jackpot, in random order. No long dry runs, and a jackpot comes about once every 20 crates. Elite crates pay at least NICE, colossus hoards at least BIG. World, Scrap Finder, heat and modifiers multiply it.
- Crates in the world are new: strapped cargo cases with a lit seam, a lock plate, a blinking beacon and a glint.

### Fairer scrapyard
- Machine ranks are rolled with **fair dice**: every rank builds up credit at its own odds, and the roll favours the ranks that are owed. The odds stay exactly as shown, but the streaks are gone: at the base odds the longest wait for a Rare drops from about 90 scrapyards to about 19, and the longest run of Junk from 19 to 5.

### Seedship Ω-7, rebuilt
- The corridors are ship corridors now: bulkhead walls with pipes, hazard trim, steel deck plates, grated junctions with turning vent fans and guide lights that run down the middle (and glow in the blackout).
- New decks: **cryo pods** with sleepers inside (some empty, some broken), **spore gardens** with glowing beds and decks **the flesh has taken**, with growths that stare back. The deeper you go, the more the Spill creeps over the floor.
- The vats in a row are joined by glowing feed pipes.

### Music
- The world themes are slower and sadder: Aeolian minor without the bright chords, half-time drums and a choir by day. The boss theme stays as it was.

### Menu
- "Hub" is now the **menu**. Every screen has a big **BACK TO THE MENU** button, and a finished run offers BACK TO THE MENU first.
- The scrap counter is smaller, and tapping it opens the upgrades.

### Lineage
- A pilot's profile shows the machine they fell (or retired) in, with every part as it was at the end.

### The end
- Someone left a greeting on the rock in the bay, and the credits have grown.

### Icons
- The app icon and the favicon say HORDEFALL, like VATBORN's.

### Fixes
- After opening the workshop (for example with cheats), the garage in a run showed no grid until a reload, so crate parts could not be placed. The workshop's hidden copy of the grid got in the way; it no longer does.

## 0.9.0 (2026-12-06)

### Fitting, after EVE Online
- Power is now **fitting**: every machine has a **powergrid** (MW) and a **CPU** (TF), and every weapon, light and gadget needs some of both (turret 3 MW / 1 TF, tesla 5 / 2, rockets 4 / 3, railgun 6 / 3, drones 2 / 3, laser sight 0 / 2 …). Armor, tanks, engines and ammo belts need nothing.
- The races differ: ogres have a big grid and little CPU, goblins and lizardfolk the other way round. Rank adds to both, and every 5 levels in a run gives +2 MW and +1 TF.
- The garage shows **both bars**, with the part you hold as a preview (red if it will not fit), and a **FITTING** list with every part, what it needs and an ONLINE / OFFLINE switch. Take a part offline to free its share; switching it back on never knocks another part off.
- An offline part says exactly why: "TESLA COIL IS OFFLINE · NEEDS 5 MW GRID (1 FREE)". Level-up cards and part tags show MW and TF too.
- **Power Cell** adds grid (4 / 5 / 6 MW). New **Co-Processor** adds CPU (2 / 3 / 4 TF). Crates offer the one you lack.
- Every starting machine fits its kit.

### Walkers no longer slide
- The crab and the walker now walk where they face. The body turns toward the stick (quicker when slow), a hard turn slows the walk and past about 100° they turn almost on the spot. No more sliding sideways or moonwalking backwards into a turn. On keys, S walks backwards slowly.

### Scrap Finder and vats
- **Scrap Finder**, a gadget in a weapon slot: no damage, but a little more scrap per level (value and drops), drums and vats turn up a bit more often, and a ping marks the nearest drum or vat with a gold arrow.
- **Vats** from VATBORN stand around the worlds (more on the seedship). Shots and blasts crack them, and every crack spills a bolt. Run one over or break it and it spills scrap, a brine puddle that burns the horde, and sometimes whatever was growing inside. They glow green at night.

### The end
- No dropship comes to the seedship. When **the Overseer** falls there, a rift tears open, swallows the horde and pulls you in… to a place no one has been. Then the credits roll.
- A new, slower and sadder theme plays there.

### Lineage
- Tap a pilot in the lineage to open their profile: portrait, machine, world, time, kills, how they fell and a short epitaph.
- There is something you can do for the fallen.

### Other
- A finished run leads back to the **hub** (ENTER). The scrapyard is the second button (Y).

## 0.8.1 (2026-12-06)

- The DEVELOPER menu moved out of the hub. It is now at the bottom of Options (opened from the hub).

## 0.8.0 (2026-12-06)

### Seedship Ω-7, the fourth world
- **Seedship Ω-7** opens when you reach the dropship in Thornwood (achievement DEEP ROOTS). It is an abnormally big ship: corridors on a grid, landing bays, rows of breeding vats, pillar halls, cargo bays, machinery, reactors and glass floors over open space. At night the lights go red, the vats glow green and the reactors pulse.
- Enemies have +40% health there, and scrap pays +60%.
- **The Overseer** wakes at 10:00 on the seedship, in place of the last vat colossus. It is a huge floating eye with lilac tentacles, and it is hard to kill:
  - It sweeps a gaze beam across the deck (red dashes warn you first).
  - It slams tentacles down on marked circles that follow where you are going.
  - It fires rings of eye bolts, opens the vats to call in drones and wardens, and pulls you in.
  - While its eye is shut it takes almost no damage.
  - At two thirds and one third of its health it gets faster and meaner. In the last third it fires two beams.
- A boss bar shows its health. Aimed weapons go for it when it is in range, and shots aimed at it fly over the horde.
- Killing it drops a hoard crate, a lot of scrap and two Brood Eggs, and the dropship comes at once (achievement OVERSEER DOWN, +3 eggs).

### New enemies per world
- **Old Haven:** gutter hounds that lunge at you, and spitters that keep their distance and spit acid.
- **Thornwood:** spore moths that fly over everything and glow, and barkbacks that shrug off half of every hit unless they burn.
- **Seedship:** vat drones that fly and shoot bolts, and armored wardens that charge. Gutter hounds are aboard too.
- Elites can be world types. Enemy shots are stopped by rocks and walls, and they can hit your tow crate.

### Power instead of the cockpit link
- Parts no longer need to touch the cockpit. Weapons and lights need **power** instead (⚡ 1 to 3 each).
- Every chassis brings 4 or 5 power, better ranks bring up to 3 more, and every 5 levels in a run add 1.
- **Power cells** come from crates, more often when you are short on power. They give +3, +4 or +5 power by rarity, but they are heavy, and a hit on one does 1.8× damage.
- Without enough power, the parts bolted on last go dark (NO POWER in the garage).

### Starter weapons per race
- Each race starts with its own weapons, and every machine in the scrapyard comes with one of them (from the ones you have unlocked): orcs an acid sprayer, turret, flamer, plow or mines; goblins a turret, rockets, mines or flamer; lizardfolk drones, a tesla coil, turret, acid sprayer or railgun; ogres a plow, thumper, turret or flamer. A worse machine can be worth it for the weapon.

### Tow crate
- Parts you are not using ride in a **tow crate** on a rope behind your machine, on a small grid.
- The horde can hit the crate. If it breaks, the parts in it are lost. A roadside garage builds a new one.
- A loaded crate is heavy and slows your acceleration. It leaves drag marks.
- Drop it in the garage for XP if you do not want it any more.
- The new upgrade TOW CRATE makes it bigger and tougher (2×2 up to 4×3). At the top level it becomes a built-in trunk that nothing can reach.

### Super weapons
- Max out two matching weapons, put them next to each other with power, and the next supply crate may hold a fusion: **UPGRADE AVAILABLE · SUPER WEAPON**, with a short animation.
- Four fusions are hidden in the game. Finding them is up to you.

### Achievements
- New: DEEP ROOTS, OVERSEER DOWN, and five hidden ones. Hidden achievements show as ??? until you get them.

### Death and sound
- When your hull breaks, your machine explodes and burns out, time slows, the music sinks under water, and the screen fades slowly into the results.
- Under a quarter hull the music muffles and you hear your heartbeat.
- **New music, darker and in minor keys:** one theme for the menus, one for each world, a night version of each, and one for the Overseer. Each world has its own sound underneath: wind, city rumble, rustling leaves, the ship's hum. At night: a siren over the city, crickets in the forest, alarms on the ship.
- New sounds for the new enemies and every move of the Overseer.

### Scrapyard
- Each offer shows its stats with numbers and bars: hull, speed, acceleration, handling, lights, power and weight. Green and red show how it compares with the other two.
- The starter weapon shows on each card. Prestige shows its level, XP and rank odds in numbers.
- A locked race shows what it brings before you recruit it.

### Driving
- Tires leave skid marks on sand, salt flats, forest floor and grass.

### Phone
- The camera is a little closer, and the HUD is a little smaller.
- **Garage:** the part you hold sits on the grid as a ghost, with its name on top. Drag it with your finger and let go to bolt it on. Tap a loose part to pick it up. The grid keeps its size, and on a phone on its side it stays on the left while the rest scrolls on the right.
- The page itself no longer zooms when you tap quickly or pinch.

### Options
- MAX ENEMIES is gone. The game decides how many enemies there are.

### About
- A new ABOUT page in the hub: who made HORDEFALL and why, with a link to VATBORN.

### Developer menu
- A new DEVELOPER menu: scrap and egg cheats, unlock worlds, races, parts or everything, max upgrades and prestige, god mode, a later start time and more XP. In the pause menu: skip a minute, level up, drop a crate, call the boss, heal. **The cheats change your save.**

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
