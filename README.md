# BLOODSOUP HELL companion app

A progressive web app (PWA): one codebase that runs in any browser and installs on iPhone, Android, Mac and Windows.

## Deploy (home server)
The live app is served from the `main` branch by Ricky's home server (Caddy, put online by a Cloudflare Tunnel) at https://bsh-companion.theunassumingtavern.dev. Pushing `main` to the server's repo publishes it. It needs HTTPS to install on phones; Cloudflare provides it. Each release's zip (in `/srv/releases/bsh-companion/` on the server) also works on any other static host. Open the link on each device:
- iPhone: Safari › Share › Add to Home Screen
- Android: Chrome › menu › Install app
- Mac / Windows: Chrome or Edge › install icon in the address bar

## Supabase setup (one time)
1. Create a free project at supabase.com.
2. SQL Editor › New query: paste all of `supabase/schema.sql` and press Run.
3. Same place: New query, paste all of `supabase/campaigns.sql` and press Run. (Run it after `schema.sql`. Safe to run again. If you ever re-run `schema.sql`, run `campaigns.sql` again after it.)
4. Same place: paste all of `supabase/username-login.sql` and press Run. (It lets players log in with a username instead of an email.)
5. Authentication › URL Configuration: set Site URL to your app's address (`https://bsh-companion.theunassumingtavern.dev`) and add the same address, with `/` or `/index.html` on the end if you like, under Redirect URLs. Without this the Forgot password email link will not bring players back to the app.
6. Authentication › Sign In / Providers › Email: turn off "Confirm email" and Save, so sign-up works without sending emails. Supabase's built-in email service only sends a few emails per hour; for more, add your own SMTP under Authentication › Emails › SMTP Settings.
7. `config.js` already holds your project URL and the publishable key. If the project ever changes, copy the new ones from Project Settings › API Keys (or API) into `config.js` before deploying.

Only the publishable key may go in `config.js` (it is public by design). Never use the secret or service_role key in the app.

Free Supabase projects can be paused after a stretch of no use; restore the project from the Supabase dashboard if that happens.

The Supabase JavaScript library (MIT license) is included in `vendor/` so the app works offline.

## Updating
The version is `APP_VERSION` in `app.js` and the cache name is `CACHE` in `sw.js`. Both are bumped with every push to `main` that makes a release (anything but docs, `tests/` and `tools/`), or installed copies may keep showing the old files. Each such push also makes a release with the app zip on the server. "Release N" sections below are feature batches, not versions (Release 5 shipped in version 4).

## Files
See `ARCHITECTURE.md` for what each file does.

## Items

- On each item (tap its line to open it): **-1 / +1** quantity, **LEFT HAND / RIGHT HAND** (one item per hand) and **BODY** for armor (only items ticked **Wearable**; any number at once; never in a hand and on the body together). Items can also be ticked **Weapon** and **Magic**; the Items tab shows what is in each hand and on the body, and **GIVE** to another character in the same campaign.
- Giving takes the quantity off the giver and adds it to the receiver (same-name items stack). Giving the last one removes the item.
- QMs get a **Give an item** form on the campaign page (any player character or NPC).
- Gifts are delivered through the `item_gifts` table and `give_item` function in `supabase/campaigns.sql` (re-run that file once). The receiving device adds the item and confirms within a few seconds.

- **Item buffs:** each item has an ITEM BUFFS card: pick a talent or skill, enter an amount (negatives allowed), and tick Hold (in a hand) and/or Wear (on the body). Neither ticked = always active while carried. Active buffs are added to the skill math automatically.
- **NPC sheets:** besides showing/hiding an NPC from the roster, a QM can HIDE SHEET: players see the name but cannot open the sheet (enforced in the database).

## Attacks, loading, and QM item changes

- **Attacks:** characters (`ch.attacks`, ABILITIES tab; Unarmed Strike by default) and weapons (`item.attacks`, on the item card) each hold a list of attacks (name, cost, Attack Dmg, range, damage type, effect). The Actions menu lists the character's own attacks always, and a weapon's only while it is in a hand (both hands for a **Two-handed** weapon). Older weapons' Cost / Attack Dmg / Range / Dmg Type became their first attack automatically.
- **Loading:** a weapon with a **Load Cost** gets a **Load** action. `load_weapon` spends the AP, takes 1 of the **Ammo** item and marks it loaded in one step. Attacks ticked **Needs loading** show LOAD FIRST until then; firing calls `set_loaded` to empty it.
- **QM item changes:** a QM can edit the ITEMS tab of any character in their campaign (`set_items`). The owner's device picks the change up within 5 s and shows a popup; the `protect_items` trigger stops an older copy's autosave from undoing it.
- Database: **re-run `supabase/campaigns.sql`** (new functions `set_items`, `load_weapon`, `set_loaded`, trigger `protect_items_trg`, and `give_item` now passes attacks along).

## Campaign roster
- Each character shows **HP, AP, SP, EP** (current / total) under its name. On your own characters (including NPCs you made) they are editable and change the same values on the sheet: HP remaining is editable on the sheet too (the old "Damage taken" field is gone; it is stored as damage behind the scenes), and AP, SP and EP have an "AP/SP/EP remaining" box on the STATS tab (blank means full). A **Damage/Healing** box with an ACCEPT button (on the sheet and on each roster entry) adds its number to HP remaining: positive heals, negative hurts. Other players' characters show the numbers read-only.
- **SKILL CHECK** opens a popup for that character: pick a skill (its modifier is listed), then ROLL D20 or type your own roll and SET ROLL. A natural 1 takes off 5, a natural 20 adds 5. The result is shown only to whoever is rolling. CLOSE (or Escape) closes it.

- **Actions > Rest** lists the five rests from the rulebook (Respite, Short, Full, Long, Extended). On your own characters, TAKE opens a roller: ROLL (or ROLL ALL) per die, or type the number from your own die (the natural 1 and 20 rule does not apply). APPLY REST then adds the HP and EP (never above the totals); Extended Rest restores both to full. Bleed Tokens, Wound Tokens and rest cooldowns are shown in the text but not tracked.

## Encounter turns
- The roster is PCs first, then NPCs, newest first. During an encounter it follows the turn order: highest initiative first, and equal totals are settled by a random tie-break drawn when each roll is saved (so every device shows the same order). Characters who have not rolled sit at the bottom. Initiative is a d12 plus the Initiative Bonus (no +/-5 on a 1 or 12, Rules 0.3.1). A total 5 or more above the next highest is a Critical Initiative: +3 AP for the first round (the AP box shows it).
- **Death at 0 HP** (Rules 0.3.1): when a character's HP drops to 0 or below (PCs, NPCs and mobs), it goes to the DEAD list at once, even mid-encounter, and its owner's device unticks **Alive** (Spiritual Guidance becomes 3). During an encounter a small "Name (Dead)" banner keeps its place in the turn order. Its turns are skipped by themselves (unless nobody alive is left in the order); if no device that may end it is open, END TURN is still there.
- A **>** arrow and a highlight mark whose turn it is, starting with the first in initiative. That player gets **END TURN**; the QM gets **ADVANCE TURN** (ends the current turn, for a player or an NPC) and **ASSIGN TURN** (pick any character that has rolled). The **ROUND** counter starts at 1 and goes up when the turn passes from the last character back to the first; Assign Turn never changes it.
- **Spending points:** during an encounter the Actions card shows **AP Remaining** and **SP Remaining**, and each cost box becomes a button for the character's owner (the QM can do it for anyone). Pressing it shows "Action Performed" and takes the cost off. A cost can have both parts, like "3 AP + 2 SP": Movement and Half Movement also cost 2 SP (Rules 0.3.1). You can't spend more AP than is left. The list also has Jump (2 AP + 2 SP), Swim and Climb (2 AP + 4 SP), Stand from Prone (3 AP), Draw/Swap Weapon (2 AP), Skill Check (3 AP) and Improvised Weapon Attack (3 AP, BP+1D6, made like any attack).
- **Weapon attacks:** every item marked as a weapon adds an "Attack: <name>" row to the Actions card, after Unarmed Strike. Its card shows the weapon's Type, Size, Weight, Dmg Type, Range, CR, Attack Dmg and Effect, and its cost box (the weapon's Cost, e.g. "2 AP") spends AP/SP like any other action. A weapon with no cost, or a cost not written as "N AP"/"N SP", shows no spend button.
- **Attacking:** during an encounter, the cost box on Unarmed Strike or an "Attack: <weapon>" row opens an attack card (for the character's owner, or the QM). Pick a target (anyone else in the encounter whose sheet you can see), then ROLL D12 or type your own d12 and press ATTACK WITH MY ROLL. The roll is d12 + your SA, with a 1 giving -5 and a 12 giving +5; a total that **equals or beats the target's DA** hits. Attack Pwr is worked out from the weapon's Attack Dmg (BP, flat numbers and dice such as "BP+2+1D6"; Unarmed Strike is BP), the target's AC is subtracted, and what is left comes off the target's HP (Rules 0.3.1: a result from 0 down to -9 still costs 1 HP; -10 or less costs none). The AP/SP cost is spent when you attack, hit or miss. If a weapon's Attack Dmg isn't a formula the app can read, a hit is reported and you apply the damage by hand. **Re-run `supabase/campaigns.sql`** (adds `deal_damage`).
- **Block / Parry:** if the target has at least 2 AP and an equipped item with a CR, an attack waits for them instead of landing at once. Their device shows an "under attack" box (a QM answers for NPCs): BLOCK / PARRY spends 2 AP and adds a roll of their best equipped CR (Rules 0.3.1; e.g. 1+1D4: ROLL CR, or type your own roll of the die; a flat CR is just added) to their DA for this attack; if that turns a hit into a miss, the attack is BLOCKED: no damage, but it still counts as a hit for its effects (a Bleed Token if Bleeding, combo bonuses); TAKE IT leaves the DA alone. The attacker sees the outcome on the attack card. If the defender doesn't respond, the QM sees an ATTACK WAITING banner on the campaign page with a **NO BLOCK** button, which finishes the attack with no change to the defender's DA. Only the first attack roll has the 1 = -5 and 12 = +5 rule; Attack Dmg dice and the block roll are plain. Targets who can't block are resolved straight away, as before.
- **Explode Tokens (ET):** a character holds 0 to 10 (INFO tab). The QM hands them out with **GIVE EXPLODE TOKENS** on the campaign page (tick the players, pick 1-3; dead characters can't gain them). Next to every roll button (initiative, skill checks, attack, block/parry, rests) there is a **Spend ET on this roll** stepper: declare how many tokens before you roll. After the dice land, the ET box lets you place each token on a die. A token adds 1 to a die; a token on a die already on its highest number makes it **explode** into another die of that type, and every die (including exploded ones) can explode once. With one die the tokens are placed for you; with several (an attack plus its damage dice, or rest dice) you choose, and you can place tokens in rounds. DONE takes the tokens off; CANCEL ROLL spends nothing. The 1 / highest-number rule on skill checks, attacks and initiative looks at the natural roll, before tokens. Typed-in numbers still work with tokens, except in rests (typed rest numbers are taken as they are). Initiative: the tokens are added into the stored Initiative Bonus. **Abilities:** *Lucky* offers a 3 ET reroll of a die; *Always So Defensive* offers a 1 ET reroll of a natural 1 on a skill check (only use it against an enemy's ability); *Flashy* makes each ET count as 2 on attack and damage rolls; *Explosive Personality* adds 1 ET each rest. Not handled: Spiritual Guidance (spending a dead character's ET on someone else's roll) and rolls inside Spawn Character. **Re-run `supabase/campaigns.sql`** (adds `set_explode_tokens`).
- **Start of turn:** the character gets all lost AP back and gains SP: 1, plus 1 for every 10 full points of max SP (nothing if AP was 0 going into the turn). At 0 SP the character is **Winded** (roster tag WINDED): no SP back at turn start until the end of their third Winded turn (the turn they dropped to 0 counts), then as normal; gaining SP any other way ends it.
- **Not enough SP:** an action costing more SP than the character has left asks for an Athletics, Fitness or Courage check, CL = the SP cost x5. Pass and it happens (and its AP is spent); fail and it fails (its AP is spent too). SP goes to 0 either way. An attack with an SP cost asks for the same check first; a pass opens the attack card with the SP already paid (no more is spent), a fail ends it. The first turn of an encounter gets no recovery. It happens once per turn, from the owner's device or the QM's.
- **End of an encounter:** every character in the campaign (NPCs too) gets SP back to full (Rules 0.3.1). **Re-run `supabase/campaigns.sql`** (`end_encounter`).
- **Events (QM):** **ADD EVENT** takes a name and an initiative number and drops it into the turn order. Events are hidden from players by default (**SHOW TO PLAYERS / HIDE FROM PLAYERS**, **REMOVE**); the QM presses END TURN / ADVANCE TURN for them. Tick **One Time** and pick a round to have the event exist in that round only (it sits at the bottom marked LATER until then). Hidden events are kept in their own table so players' devices never receive their names.
- Needs the updated `campaigns.sql` (turn functions, `set_vital`, `start_turn`, the events table and `add_event` / `set_event_visible` / `remove_event`; initiative rolls carry a tie-break).

## Spawn Character
- **SPAWN CHARACTER** (QM, campaign page) asks "Who is this character for?" with a checkbox for every member (tick any number, or none for an NPC), then starts a turn-based character creation. Everyone in the campaign is taken to the spawn page, which lists the non-QM players (by username) in a random order and has a **VIEW CHARACTER SHEET** button that opens the character as it stands (read only).
- Turns, in order (it wraps round if there are fewer players than steps): physical description (1-3 sentences) -> pick 1 of 2 random abilities -> pick 1 of 2 random fighting styles -> pick 1 of 2 random weapons (added as a weapon item) -> backstory -> motivation. Then every player at once does four sets of: +2 to a talent, -1 to a different talent, +1 proficiency to a skill.
- The database does the dice (player order, the two options, and which ticked player gets the character). The abilities (d20), fighting styles (d8) and weapons (all 12 weapon types, which fills the blank rows 6 and 12 of the Weapons Table) come from `spawndata.js`, copied from the rulebook.
- If the new owner has characters in the campaign whose **Alive** box is unticked, they pick one as the previous incarnation (or none); the new sheet's Incarnation is that character's number + 1 (a blank number counts as 1). The new character appears on the owner's device; with nobody ticked a QM's device saves it as a hidden NPC.
- The QM can **SEND BACK ONE STEP** (the rulebook gives the QM veto: that choice is wiped and fresh options are rolled) or **CANCEL SPAWN**.
- Special abilities (Battle Versatility, Indecisive, Highly Capable) are added as text; roll and apply their extra picks by hand. Needs the updated `campaigns.sql` (`campaigns.spawn` plus the `start_spawn`, `spawn_submit`, `spawn_points`, `spawn_incarnation`, `spawn_veto`, `cancel_spawn` and `finish_spawn` functions).

## Encounter maps
- On the campaign page the QM gets **CREATE ENCOUNTER MAP** and every member gets **VIEW ENCOUNTER MAPS**. The editor takes a name and a picture (shrunk to 1600 px and saved as JPEG), then you fit the grid: **square size**, **X / Y** position of the top-left corner (all in the picture's own pixels), and **columns / rows**. Changing size or position refills columns and rows to cover the picture until you type them by hand; **FILL THE PICTURE** refills them again.
- Maps start hidden. The QM shows or hides each one (**SHOW TO PLAYERS / HIDE FROM PLAYERS**), edits it (the picture is kept unless you choose a new one) or deletes it (tap twice). Players only receive the maps that are shown. The viewer has ZOOM IN / ZOOM OUT / FIT.
- **In an encounter:** the QM's encounter banner has **ADD MAP** (pick one of the campaign's maps; then CHANGE MAP / REMOVE MAP). Everyone gets a **MAP** tab on the left edge of the encounter page and an **ENCOUNTER** tab on the right edge of the map to flip between the two. The map is open to players for as long as the encounter lasts even if it is still hidden in the list; ending the encounter or removing the map closes it. Needs `set_encounter_map` from the updated `campaigns.sql`.
- **Tokens:** while the encounter map is open, a **Tokens** panel lists the characters you may place (your own; the QM gets everyone, NPCs too). **DROP ON MAP** puts the token on the first free grid square; drag it to move (it snaps to the grid), or tap it and use the arrows. Tap any token to see the character's name for 3 seconds. A token is a coloured circle with the character's initiative number unless the character has a **Map token** picture (INFO tab, shrunk to 96 px), which replaces it. Tokens last as long as the map is in the encounter (changing or removing the map, or ending the encounter, clears them). A hidden NPC's token is never sent to players. Needs `encounter_tokens`, `set_token` and `remove_token` from the updated `campaigns.sql`.
- Pictures live in the database (up to 30 maps per campaign). Needs the updated `campaigns.sql` (`encounter_maps` table and the `save_map`, `set_map_visible`, `delete_map` functions).

## Rules page and version

- **RULES**, **GUIDE** and **NOTES** sit together at the top of every screen (a second row under BACK / LOG OUT on screens 640px wide or less; NOTES only when logged in; each is hidden on its own page). **RULES** opens the rulebook (version 0.3.1, from version 6), stored in `rules.js`. The contents list is clickable. It was converted from `Rulebook_0.3.odt` and is now edited directly in `rules.js`: send rule changes in chat.
- **GUIDE** opens the user guide (how to use the app), on the same dark-gray page with a clickable contents list. It is in the top bar on every screen and on the home screen. The text lives in `USER_GUIDE.md`; run `python3 tools/build_guide.py` after editing it to rebuild `guide.js`. Edit the .md, never `guide.js`.
- The app version shows at the bottom of the title page. It lives in `app.js` as `APP_VERSION` and is bumped with every release (CLAUDE.md, Shipping).
- **Weapons:** ticking Weapon on an item shows the rulebook's weapon properties (Type, Size/Style, Weight, Dmg Type, Range, Cost, CR, Attack Dmg, Effect). They travel with the item when it is given. Size/Style is a dropdown of the 9 combinations of size (Light, Balanced, Heavy) and style (Melee, Mid-Range, Projectile); `weaponProps` keeps the combined text in `size` plus `sizeClass` and `style` separately. An older typed value that names a size and a style is converted; one that doesn't is kept and shown as "(old)". The rest are free text.
- **Magic items:** ticking Magic shows Type, Attunement, Max Charges, Effect and a Spellbook checkbox. The Charges field on the item line appears only for magic items; it runs from 0 up to Max Charges (setting Max Charges fills it, lowering the max pulls it down). All of it travels with the item when it is given.

## Describe card, incarnation default, import / export
- When a spawned character is handed to a player, a **Describe Your Character** card opens on that player's device asking for name, species, sex, age, height, weight and money (SAVE, or LATER to fill it in on the sheet). NPCs skip it.
- New characters start with **Incarnation 1** (existing sheets with a blank Incarnation are left alone).
- **EXPORT SHEET** (top of any character sheet, including ones you are only viewing) downloads `<name>.bloodsoup.json`: the whole sheet, without its id, campaign or owner. **IMPORT CHARACTER** (on the Characters list) loads such a file as a new character of your own (new id, not in any campaign). The import rebuilds every field with limits (text lengths, number-only fields, 9 talents and so on) and refuses files that are not from this app, so a damaged or hand-edited file can't put anything odd on a sheet.

## Make NPC

A QM can turn any character in their campaign into an NPC, including one already handed to a player: open the sheet (yours, or a player's from the campaign page), go to the Info tab and tap MAKE NPC twice. The character moves to the QM as a hidden NPC of that campaign and the player loses it. Re-run `supabase/campaigns.sql` once (adds `make_npc`).

## NPC owners, the NPCs list, and managing NPCs

Every NPC has an **owner** (the QM who made it). NPCs are listed on the owner's Characters page under their own **NPCs** heading, whether or not they are in a campaign. An NPC outside any campaign simply stays there, on its owner's page, with "no campaign" beside it. Deleting a campaign, or a QM leaving it, no longer deletes its NPCs: they leave the campaign and stay with their owner (hidden).

On an NPC's sheet (Info tab, under the campaign field):
- In a campaign, a QM of that campaign sees **MOVE NPC** (to another campaign you are also QM of; its owner must be in that campaign; it arrives hidden), **GIVE CONTROL** (the NPC becomes that player's ordinary character) and **REMOVE FROM CAMPAIGN** (it is kept, with its owner).
- Outside a campaign, its owner sees **ADD TO CAMPAIGN** (a campaign they are QM of; it arrives hidden).
- To delete an NPC for good, the owner uses DELETE CHARACTER at the bottom of its sheet.

Each action needs a second tap. Taking an NPC out of a campaign, moving it or giving it away also takes it out of any running encounter (initiative, map token, and the turn if it was theirs).

Not changed: a QM who steps down still passes their NPCs in that campaign to a QM who stays. Re-run `supabase/campaigns.sql` once (adds `unlink_npc`, `move_npc`, `give_npc`, `add_npc_to_campaign`, and changes what happens to NPCs when a campaign is deleted).

## Critical hits, critical misses, and Combo Attacks
- **Absorbed hits:** a hit whose Attack Pwr is at or below the target's AC is still a hit; it just deals 0 damage.
- **Crits:** an attack that beats the target's DA by 10 or more is a **Critical Hit**: the damage roll is doubled before the target's AC is subtracted (Rules 0.3.1). An attack that misses by 10 or more is a **Critical Miss**: the attacker recovers 2 less AP when their next turn starts.
- **Combo Attack** (Actions menu, 3 AP): the Leader picks a Finisher (another character in the encounter), picks one of the 8 combo skills and rolls a d20 (Explode Tokens allowed). The result sets the Combo Level (0/10/15/20/25) and is held until the Leader's next turn begins.
- On their turn the Finisher ticks **Combo Attack with <Leader>** in a weapon attack card. The Leader then gets a prompt to pick an attack and roll, and the target defends against both as normal. The bonus applies to both attackers; a hit can become a crit retroactively. If both miss, the Finisher rerolls a plain d12.
- The Finisher can decline a waiting combo (the Leader gets the 3 AP back). A combo also ends if either character leaves the encounter.
- **Database:** re-run `supabase/campaigns.sql` (new RPCs and changed `start_turn`, `start_attack`, `resolve_attack`).

## Bleed and Wound Tokens, rest cooldowns, custom actions, mobs and the codex
- **Tokens:** `vitals.bt`, `vitals.wt` and `vitals.bleeding` (STATS tab, roster tags, roster BLEEDING button). Every 20 BT and every WT cuts all Aggregate Stats 10%; 2+ WT is -3 on Skill Checks and 3+ WT is disadvantage (the popup shows it); 20+ BT doubles SP costs; 50+ BT stuns and 100+ incapacitates (tags). Bleeding adds a BT at each turn start and each hit; a hit of 25/50/75% of max HP adds 1/2/3 WT. Rests roll how many BT come off; Extended Rest clears all BT and 1 WT. Respite and Short Rest lock until 2 / 6 EP are recovered by other rests (`vitals.restCd`). Engine: `BSH.TOKENS`.
- **Custom actions:** `customActions` on a character (ABILITIES tab): name, cost (`2 AP` / `1 SP` gets a spend button), description. Listed in the Actions menu before Rest. Included in sheet export/import.
- **MAKE MOBS** (QM, campaign page): since version 4 it opens the campaign compendium's ADD MOBS (see Compendiums); the old copy-an-NPC maker is gone. `info.kind` is `mob` or `boss`, `info.mobBase` the shared name.
- **CODEX** (campaign page): `campaigns.codex` holds `mobs` and `items` entries and a `removed` list. Any member's app records visible mobs/bosses and items once (`codex_record`); only a QM removes (`codex_remove`), and a removed key is not recorded again.
- **Database:** re-run `supabase/campaigns.sql` (`set_vital` now also sets `bt`, `wt`, `bleeding`; new `campaigns.codex` column and `codex_record` / `codex_remove`).

## Compendiums
- **COMPENDIUM** (home screen): a player's own libraries (`compendiums` table: `owner`, `name`, `data` jsonb up to 5 MB). Each holds items, mobs, abilities, attacks and custom actions, edited on the sheet screen (tabs INFO / ITEMS / MOBS / ABILITIES). EXPORT / IMPORT COMPENDIUM use a `bloodsoup-hell-compendium` file; importing makes a new compendium.
- **Mobs** are sheets plus: Mob/Boss, a stat variation % (HP, SP, RD, IB, EP, SA, DA, BP, AC), a ± range on each talent and proficiency, and DROPS (compendium items with a chance % and a min-max amount) instead of ITEMS. MAKE MOB turns one of your characters into a mob, its items becoming sure drops.
- **Copies:** FROM COMPENDIUM (ITEMS tab) and ADD FROM COMPENDIUM (ABILITIES tab) add a copy carrying `cref = {c: compendium id, e: entry id}`. UPDATE FROM COMPENDIUM replaces a copy with the latest version (an item keeps quantity, charges, hands, loaded mark and uid).
- **Campaign compendium** (QM, COMPENDIUM on the campaign page): `campaigns.compendium_id`, set by `set_campaign_compendium` (QM only, one of your own or none). Every QM of the campaign can read it; players never can; only the owner changes it. ADD MOBS makes hidden NPCs "Goblin 1", "Goblin 2"... (numbering continues), rolled from the ranges and drops, with `info.kind`, `info.mobBase` and `info.cref` (the NPC's INFO tab has UPDATE FROM COMPENDIUM: rolls again, keeps name, vitals, tokens and items). GIVE ITEM sends a compendium item through `give_item`, which now passes `cref` along.
- **Database:** re-run `supabase/campaigns.sql` (new `compendiums` table and policies, `campaigns.compendium_id`, `compendium_qm_reads`, `set_campaign_compendium`; `give_item` passes `cref`).
- Sheet export now includes the character's own attacks (they were left out of the file before).

## Mobs and sheet cleanup (version 4)
- **Mobs only from the compendium:** MAKE MOBS opens the campaign compendium at ADD MOBS. Mob and boss NPCs (`info.kind` `mob` / `boss`) are left off My Characters while in a campaign, and are **deleted** (not kept) when removed from the campaign (`unlink_npc`, REMOVE AND DELETE on the INFO tab) or when the campaign is deleted. A QM who leaves still hands their NPCs, mobs included, to another QM.
- **Compendium mob extras:** `var.talentMin/talentMax/profMin/profMax` keep each copy's Talent level and Proficiency level between a floor and a ceiling (varied entries are nudged one point at a time, never past their own ranges). `rand = {sex: "Male, Female", ageMin, ageMax, heightMin, heightMax (inches, written 5'10"), weightMin, weightMax}` rolls looks for each copy. A drop line has `carry` (default true) and `equip` (`''`, `R`, `L`, `LR`, `B`); a drop that is not carried becomes an item with `loot: true` (tagged LOOT, never equipped, no buffs). Mobs have no Explode / Totem / Legacy Tokens or money (fields hidden, values dropped at spawn). UPDATE on a mob NPC keeps its rolled looks.
- **Whole-number mob stats:** `BSH.compute` rounds a mob's or boss's stat totals (spreadsheet ROUND), so variation never shows decimals.
- **SAVE / EDIT:** items, abilities, attacks and custom actions (sheets and compendiums) store `locked: true`; locked fields are disabled except quantity, charges, equipping, GIVE and UPDATE. A compendium mob has SAVE MOB / EDIT MOB (`mob.locked`), locking all its tabs.
- **Item row:** the line is chevron, name, hand marker, Qty; Charges and REMOVE moved into the opened item. The attack Name and Cost boxes are labelled.
- **Database:** re-run `supabase/campaigns.sql` (new `is_mob_npc`; `unlink_npc`, the leave trigger and the campaign-delete trigger delete mob NPCs).

## Running the table (also version 4)
- **QM column:** on screens 1000px and wider the campaign page puts the QM tools (`#campQmCol`: NPC buttons, spawn, maps, Give an item) in a sticky column beside the roster (`.camp-cols.qm`); phones stack them.
- **QM edits current values:** the QM's roster rows have the value boxes and DMG/HEAL for every character. A character the QM doesn't own goes through `qm_set_vitals(p_campaign, p_character, p_vitals)` (QM only; keys `damage`, `apRemaining`, `spRemaining`, `epRemaining`; number or null = full).
- **QM ends an NPC's turn:** END TURN on the NPC's roster row while it is its turn (`advance_turn` already allowed QMs).
- **Undo Action:** before an attack, combo, spend, load or rest during an encounter the app calls `push_undo(p_campaign, p_actor, p_label, p_others)`; the server snapshots the vitals, Explode Tokens and weapons' loaded marks of the actor and the characters touched, plus the encounter's `attack`, `lastAttack` and the actor's combo, into `encounter_undo` (no read access for anyone; security-definer functions only). `encounter.undo = {actor: [labels]}` drives the roster's UNDO button (owner, or QM). `undo_action` restores the newest snapshot (the attack / last attack only if still the actor's). Two per character; `advance_turn`, `assign_turn`, `start_encounter` and `end_encounter` clear them. Local backend: `bsh.undo`.
- **Feedback:** `showRoll(el, headline, calc)` puts a roll's outcome in `.roll-big` (bright, in a highlighted box, fades in after 0.5 s) and the calculation in `.calc` (larger). Changed roster values keep the old number for 0.5 s and then flash (`fxChange`; no delay under jsdom, no animation with reduced motion).
- **Database:** re-run `supabase/campaigns.sql` (new `qm_set_vitals`, `encounter_undo` table, `can_act_for`, `push_undo`, `undo_action`; `advance_turn`, `assign_turn`, `start_encounter`, `end_encounter` clear undo).

## Compendium quantity and weapon Size/Style (version 5)
- **Compendium items have no quantity:** no Qty box or -1/+1 inside a compendium. FROM COMPENDIUM and the campaign GIVE ITEM start the copy at 1. Old `qty` values in compendium data are ignored, not deleted.
- **Weapon Size/Style dropdown:** see Items › Weapons. No database change: `campaigns.sql` does not need re-running.

## Rulebook 0.3.1 (version 6)
- **RULES** now shows rulebook 0.3.1: a full review settled contradictions and gaps (D12 attacks, death at 0 HP, Parry/Block, Wound Tokens, Exhaustion by % of EP, Winded, Challenge Level (CL), rounding, ranges in meters, Swim/Climb/Jump, Unconscious and more). Only the rulebook text changed; the app's own math does not match every new rule yet (see BACKLOG.md). No database change: `campaigns.sql` does not need re-running.

## Tavern account (version 7)
- BSH's Supabase project is now the **Tavern project**: one Tavern account (email or username + password) works in BSH, Lifebrained, Poly Runner and the Tavern landing page, signed in separately in each. The log-in, create-account and forgot-password screens and the guide say "Tavern account". Roles live in `tavern_roles` (set up by the Tavern-Manager repo's `supabase/tavern-account.sql`). No BSH database change: `campaigns.sql` does not need re-running.
