// Hecho por taller/traducir.py a partir del planificador en Python: no se edita a mano.
import { $add, $and, $b, $bind, $bound, $ck, $class, $cmp, $D, $del, $ent, $eq, $f, $fmt, $fs, $g, $iadd, $imp, $in, $is, $it, $kw, $m, $mod, $modulo, $mul, $or, $s, $sl, $sub, $T, $un } from './base.js?v=c9253ac70b';
Object.assign($fs, {"/bounce/render/setlib/dining_room.json":{"use":"thanksgiving dinner, dining room, family dinner, kitchen, holiday meal, grandma's house","look":"room","surface":"wood","ambience":null,"stage":[-10,-2,10,6],"lanes":[],"spots":[[-12,4,140],[12.5,6,200]]},"/bounce/render/setlib/doctor_office.json":{"use":"doctor's office, exam room, check-up, clinic, hospital room, nurse, sick kid","look":"room","surface":"tile","ambience":null,"stage":[-8,-3,8,6],"lanes":[],"spots":[[-10,4,140],[10,5,200]]},"/bounce/render/setlib/map_room.json":{"use":"the Runners' map room: a desk covered in paper maps, maps pinned on every wall, stacks of maps to the ceiling (drawing maps, planning)","look":"room","surface":"wood","ambience":null,"stage":[-10,-8,10,8],"regions":[],"lanes":[],"spots":[]},"/bounce/render/setlib/maze_aerial.json":{"use":"aerial view of the whole town surrounded by the maze ring (wide/top shots on a frames box)","look":"aerial","surface":"concrete","ambience":null,"stage":[-14,-14,14,14],"regions":[],"lanes":[],"spots":[]},"/bounce/render/setlib/maze_deadend.json":{"use":"a dead end inside the maze at its outer wall, with a tiny hidden door under a NO RUNNING sign (the way out); night by default","look":"night","surface":"grass","ambience":null,"stage":[-8,-8,8,40],"regions":[],"lanes":[],"spots":[]},"/bounce/render/setlib/maze_exit.json":{"use":"outside the maze at sunrise, by the tiny door in its outer wall, with a small pizza shop right beside it (look dusk = sunrise)","look":"dusk","surface":"grass","ambience":null,"stage":[-10,-6,22,14],"regions":[[[-3,-8,3,140],"grass"],[[7,2,23,10],"concrete"]],"lanes":[],"spots":[]},"/bounce/render/setlib/maze_gate.json":{"use":"the town square in front of the maze's great gate: Runners at the start line, the gate closing at sunset, crowds waiting, throwing things over the wall (look day / dusk / night)","look":"day","surface":"concrete","ambience":null,"stage":[-24,-12,24,14],"regions":[[[-300,-260,300,-14],"grass"],[[-35,-14,35,20],"concrete"]],"lanes":[[-60,12,60,12],[-60,18,60,18]],"spots":[[-18,8,200],[20,9,160],[-14,15,210]]},"/bounce/render/setlib/maze_hall.json":{"use":"inside the maze: a long stone hall with lanterns, corners left and right; walking, chases, the monster, hiding (night by default; look day / dusk too)","look":"night","surface":"grass","ambience":null,"stage":[-8,-40,8,40],"regions":[],"lanes":[],"spots":[]},"/bounce/render/setlib/north_pole.json":{"use":"christmas, santa, elves, north pole, workshop, snow, presents, reindeer, sleigh","look":"day","surface":"grass","ambience":null,"stage":[-20,-6,20,6],"lanes":[[-60,-3.0,60,-3.0],[-60,3.5,60,3.5]],"spots":[[-12,-4,20],[-10,-5,-40],[12,-4.5,-20],[14,-3.5,30]]},"/bounce/render/setlib/playground.json":{"use":"playground, sandbox, slide, jungle gym, swings; at night by default (the Cootie Queen's sandbox)","look":"night","surface":"grass","ambience":null,"stage":[-20,-3,20,8],"regions":[[[-200,-3,200,3],"concrete"],[[-5.5,-15.5,5.5,-4.5],"sand"]],"lanes":[[-70,0.5,70,0.5]],"spots":[[-14,10,200],[16,11,160]]},"/bounce/core/picture_words.json":{"_doc":"Words a line can name that MUST be visibly staged in that beat (user rule 2026-11-19: the picture shows what the narrator says). Each entry: words (forms that trigger it), need (ANY one of these satisfies it; 'a+b' = both). Evidence: set:<set>, prop:<name> (a plan prop with that name), model:<name> (a prop with a real model, not a box), held:<item> (do hold/selfie/photo), verb:<verb>, creature:<style> (turkeys entry), bus, crowd (followers block or 6+ extras). Add words as new stories need them. A beat may waive one with \"not_shown\": {\"word\": \"why\"}; check prints every waiver for the user.","entries":[{"words":["controller","controllers"],"need":["held:controller"]},{"words":["phone","phones","selfie","selfies"],"need":["held:phone"]},{"words":["camera"],"need":["held:camera"]},{"words":["pizza"],"need":["held:pizza","prop:pizza","held:pizza_box","prop:pizza_box","held:pizza_box_open","prop:pizza_box_open","held:pizza_slice","set:maze_exit"]},{"words":["skateboard","skateboards"],"need":["held:skateboard","prop:skateboard"]},{"words":["soda","sodas","drink"],"need":["held:soda","prop:soda"]},{"words":["homework","notebook"],"need":["prop:homework","held:homework"]},{"words":["knife"],"need":["held:knife","prop:knife"]},{"words":["coffee","mug"],"need":["held:mug","prop:mug"]},{"words":["lamp"],"need":["prop:lamp"]},{"words":["mud","muddy"],"need":["prop:mud"]},{"words":["cookie","cookies"],"need":["prop:cookie jar","prop:cookies","held:cookie"]},{"words":["plate","plates"],"need":["prop:plates","set:dining_room"]},{"words":["remote"],"need":["prop:remote","held:remote"]},{"words":["bike","bicycle"],"need":["prop:bike","verb:ride"]},{"words":["toothbrush","teeth"],"need":["held:toothbrush"]},{"words":["ticket","tickets"],"need":["held:ticket","prop:ticket"]},{"words":["tray","trays"],"need":["prop:tray","held:tray","set:cafeteria"]},{"words":["lunch"],"need":["set:cafeteria","prop:lunch","held:lunch","held:tray"]},{"words":["door"],"need":["prop:door","verb:open_door","set:school_hall","set:bedroom","set:maze_deadend","set:maze_exit","prop:door_leaf"]},{"words":["nest"],"need":["prop:nest"]},{"words":["ham"],"need":["set:dining_room"]},{"words":["turkey","turkeys","gobble"],"need":["creature:turkey","set:dining_room"]},{"words":["pigeon","pigeons"],"need":["creature:pigeon"]},{"words":["bus"],"need":["bus","prop:bus"]},{"words":["desk"],"need":["set:bedroom","prop:desk"]},{"words":["bed"],"need":["set:bedroom"]},{"words":["mirror"],"need":["set:bedroom","prop:mirror"]},{"words":["night-lights","night-light","nightlight"],"need":["prop:night-lights"]},{"words":["swing","swings"],"need":["prop:swing","verb:swing"]},{"words":["bleachers"],"need":["prop:bleachers"]},{"words":["stairs","steps","staircase"],"need":["prop:stairs"]},{"words":["table"],"need":["set:dining_room","set:cafeteria","prop:table"]},{"words":["bathroom","toilet"],"need":["set:bathroom"]},{"words":["kitchen"],"need":["set:dining_room","set:kitchen"]},{"words":["classroom","class"],"need":["set:classroom","set:school_hall"]},{"words":["lawn","yard"],"need":["set:driveway"]},{"words":["cafeteria"],"need":["set:cafeteria"]},{"words":["hallway","hall","halls"],"need":["set:school_hall","set:school_hall_night","set:maze_hall","set:maze_deadend"]},{"words":["bedroom","room"],"need":["set:bedroom"]},{"words":["park","playground","recess"],"need":["set:park","set:playground"]},{"words":["sidewalk","street","road"],"need":["set:school_front","set:driveway"]},{"words":["driveway","house","home"],"need":["set:driveway","set:bedroom","set:dining_room"]},{"words":["bench"],"need":["set:park","set:school_front","prop:bench"]},{"words":["slide"],"need":["prop:slide","verb:slide_down"]},{"words":["sit","sat","sitting","seat","seated"],"need":["verb:sit"]},{"words":["sleep","slept","sleeping","asleep"],"need":["verb:sleep","verb:lie","face:sleep"]},{"words":["eat","ate","eating"],"need":["verb:eat"]},{"words":["ride","rode","riding"],"need":["verb:ride"]},{"words":["brush","brushed","brushing"],"need":["verb:loop+held:toothbrush"]},{"words":["hug","hugged","hugging"],"need":["verb:hug"]},{"words":["carry","carried","carrying"],"need":["verb:carry","held:*"]},{"words":["gave","give","handed","hands"],"need":["verb:give"]},{"words":["fall","fell","falls","falling","faceplant","faceplanted"],"need":["verb:fall","verb:drop","verb:fall_back","verb:sink"]},{"words":["jump","jumped","jumps"],"need":["verb:jump","verb:hop"]},{"words":["sink","sank","sinks"],"need":["verb:sink"]},{"words":["popped","pop"],"need":["bug:antennae","verb:pop"]},{"words":["wave","waved"],"need":["verb:wave"]},{"words":["point","pointed"],"need":["verb:point"]},{"words":["walk","walked","walking"],"need":["verb:walk","verb:run"]},{"words":["run","ran","running","sprint","sprinted"],"need":["verb:run"]},{"words":["cry","cried","crying","tears"],"need":["face:cry","face:sob","face:teary"]},{"words":["laugh","laughed","laughing"],"need":["face:joy","face:grin","face:happy"]},{"words":["gasp","gasped"],"need":["verb:shock","face:shock"]},{"words":["followers","crowd","parade"],"need":["crowd"]},{"words":["spots","spot","spotted"],"need":["bug:spots"]},{"words":["antennae","antenna"],"need":["bug:antennae","creature:bug"]},{"words":["wings","wing"],"need":["bug:wings","creature:firefly","creature:queen"]},{"words":["beetle","beetles"],"need":["creature:beetle"]},{"words":["ladybug","ladybugs"],"need":["creature:ladybug"]},{"words":["firefly","fireflies"],"need":["creature:firefly"]},{"words":["bug","bugs","cooties","cootie"],"need":["bug:spots","creature:bug","verb:draw"]},{"words":["queen"],"need":["creature:queen"]},{"words":["marker","markers"],"need":["held:marker","prop:marker"]},{"words":["draw","drew","drawing","circle"],"need":["verb:draw"]},{"words":["high-five","high-fived","high-fives","fives"],"need":["verb:high_five"]},{"words":["flying","flew","fly","hover","landed"],"need":["verb:fly","verb:land","creature:firefly"]},{"words":["sandbox","sand"],"need":["prop:sandbox","set:playground"]},{"words":["doctor","hospital","clinic"],"need":["set:doctor_office","verb:scoop"]},{"words":["weddings","wedding","bride","groom"],"need":["prop:wedding_arch"]},{"words":["noodles","noodle"],"need":["held:pool_noodle","prop:pool_noodle"]},{"words":["mitts","mitt"],"need":["held:oven_mitt","prop:oven_mitt"]},{"words":["tv","television"],"need":["prop:console","prop:tv"]},{"words":["announcements","microphone","mic"],"need":["prop:microphone"]},{"words":["soccer","ball"],"need":["prop:soccer_ball"]},{"words":["breakfast","cereal"],"need":["prop:cereal_bowl","held:cereal_bowl","set:dining_room"]},{"words":["photo","photos","picture"],"need":["verb:photo","prop:shelf_photo","held:camera"]},{"words":["dog","dogs","puppy"],"need":["creature:dog"]},{"words":["maze","mazes"],"need":["set:maze_gate","set:maze_hall","set:maze_deadend","set:maze_exit","set:maze_aerial"]},{"words":["gate","gates"],"need":["set:maze_gate","prop:maze_door"]},{"words":["gatekeeper","gatekeeper's"],"need":["creature:gatekeeper"]},{"words":["walls","wall"],"need":["set:maze_gate","set:maze_hall","set:maze_deadend","set:maze_exit","set:maze_aerial","prop:maze_slab"]},{"words":["statue"],"need":["prop:statue_broken"]},{"words":["puddle"],"need":["prop:puddle"]},{"words":["map","maps"],"need":["held:map_paper","prop:map_pile","prop:map_stack","set:map_room"]},{"words":["rocking"],"need":["verb:rock_race","prop:rocking_chair"]},{"words":["race"],"need":["verb:rock_race","verb:run","prop:finish_ribbon"]},{"words":["papa","papas"],"need":["prop:potato_chip","held:potato_chip","prop:chip_mountain","prop:papa","prop:papas"]},{"words":["sopa","sopas"],"need":["prop:soup_bowl","held:soup_bowl","prop:sopa"]},{"words":["alarma"],"need":["prop:alarm_light","prop:alarma"]},{"words":["perro","perros"],"need":["creature:dog"]},{"words":["torta"],"need":["prop:torta"]},{"words":["cartón","carton"],"need":["prop:cero"]}]},"/assets/avatars_classic/ben/avatar.json":0,"/avatars_classic/ben.json":{"role":"classmate"},"/assets/avatars_classic/dad/avatar.json":0,"/avatars_classic/dad.json":{"role":"dad"},"/assets/avatars_classic/dad_rain/avatar.json":0,"/avatars_classic/dad_rain.json":{"role":"dad in a raincoat"},"/assets/avatars_classic/dex/avatar.json":0,"/avatars_classic/dex.json":{"role":"classmate"},"/assets/avatars_classic/doctor/avatar.json":0,"/avatars_classic/doctor.json":{"role":"doctor"},"/assets/avatars_classic/doctor_suit/avatar.json":0,"/avatars_classic/doctor_suit.json":{"role":"the doctor in a space suit"},"/assets/avatars_classic/fogg/avatar.json":0,"/avatars_classic/fogg.json":{"role":"mailman Mr. Fogg"},"/assets/avatars_classic/gary/avatar.json":0,"/avatars_classic/gary.json":{"role":"Gary, hiding in the maze since 1987 (old man, long grey beard)"},"/assets/avatars_classic/grandma/avatar.json":0,"/avatars_classic/grandma.json":{"role":"grandma (cooties)"},"/assets/avatars_classic/holly/avatar.json":0,"/avatars_classic/holly.json":{"role":"elf (girl)"},"/assets/avatars_classic/ivy/avatar.json":0,"/avatars_classic/ivy.json":{"role":"classmate (girl)"},"/assets/avatars_classic/jax/avatar.json":0,"/avatars_classic/jax.json":{"role":"popular rival"},"/assets/avatars_classic/kai/avatar.json":0,"/avatars_classic/kai.json":{"role":"classmate"},"/assets/avatars_classic/lily/avatar.json":0,"/avatars_classic/lily.json":{"role":"classmate (girl)"},"/assets/avatars_classic/lunchlady/avatar.json":0,"/avatars_classic/lunchlady.json":{"role":"lunch lady"},"/assets/avatars_classic/mayor/avatar.json":0,"/avatars_classic/mayor.json":{"role":"mayor"},"/assets/avatars_classic/mia/avatar.json":0,"/avatars_classic/mia.json":{"role":"classmate (girl)"},"/assets/avatars_classic/milo/avatar.json":0,"/avatars_classic/milo.json":{"role":"classmate"},"/assets/avatars_classic/mom/avatar.json":0,"/avatars_classic/mom.json":{"role":"mom"},"/assets/avatars_classic/mrsclaus/avatar.json":0,"/avatars_classic/mrsclaus.json":{"role":"mrs claus"},"/assets/avatars_classic/nora/avatar.json":0,"/avatars_classic/nora.json":{"role":"best friend (girl)"},"/assets/avatars_classic/payaso/avatar.json":0,"/avatars_classic/payaso.json":{"role":"clown (tools/make_clown.py)"},"/assets/avatars_classic/pip/avatar.json":0,"/avatars_classic/pip.json":{"role":"elf (boy)"},"/assets/avatars_classic/pizza_guy/avatar.json":0,"/avatars_classic/pizza_guy.json":{"role":"pizza delivery guy with a long beard (the maze)"},"/assets/avatars_classic/principal/avatar.json":0,"/avatars_classic/principal.json":{"role":"principal"},"/assets/avatars_classic/red/avatar.json":0,"/avatars_classic/red.json":{"role":"main kid"},"/assets/avatars_classic/remy/avatar.json":0,"/avatars_classic/remy.json":{"role":"main kid (selfies)"},"/assets/avatars_classic/rosa/avatar.json":0,"/avatars_classic/rosa.json":{"role":"remy's mom"},"/assets/avatars_classic/santa/avatar.json":0,"/avatars_classic/santa.json":{"role":"santa"},"/assets/avatars_classic/skye/avatar.json":0,"/avatars_classic/skye.json":{"role":"influencer girl"},"/assets/avatars_classic/sombra_fogg/avatar.json":0,"/avatars_classic/sombra_fogg.json":{"role":"living shadow of fogg (tools/make_shadow.py)"},"/assets/avatars_classic/sombra_grandma/avatar.json":0,"/avatars_classic/sombra_grandma.json":{"role":"living shadow of grandma (tools/make_shadow.py)"},"/assets/avatars_classic/sombra_kai/avatar.json":0,"/avatars_classic/sombra_kai.json":{"role":"living shadow of kai (tools/make_shadow.py)"},"/assets/avatars_classic/sombra_mayor/avatar.json":0,"/avatars_classic/sombra_mayor.json":{"role":"living shadow of mayor (tools/make_shadow.py)"},"/assets/avatars_classic/sombra_mia/avatar.json":0,"/avatars_classic/sombra_mia.json":{"role":"living shadow of mia (tools/make_shadow.py)"},"/assets/avatars_classic/sombra_teacher/avatar.json":0,"/avatars_classic/sombra_teacher.json":{"role":"living shadow of teacher (tools/make_shadow.py)"},"/assets/avatars_classic/teacher/avatar.json":0,"/avatars_classic/teacher.json":{"role":"teacher"},"/assets/avatars_classic/tess/avatar.json":0,"/avatars_classic/tess.json":{"role":"quiet girl with a camera"},"/assets/avatars_classic/theo/avatar.json":0,"/avatars_classic/theo.json":{"role":"shy kid"},"/assets/avatars_classic/zoe/avatar.json":0,"/avatars_classic/zoe.json":{"role":"classmate (girl)"},"/assets/generated/faces/angry.png":0,"/assets/generated/faces/blank.png":0,"/assets/generated/faces/blushing.png":0,"/assets/generated/faces/cry.png":0,"/assets/generated/faces/dizzy.png":0,"/assets/generated/faces/evil.png":0,"/assets/generated/faces/furious.png":0,"/assets/generated/faces/grin.png":0,"/assets/generated/faces/happy.png":0,"/assets/generated/faces/joy.png":0,"/assets/generated/faces/love.png":0,"/assets/generated/faces/neutral.png":0,"/assets/generated/faces/pain.png":0,"/assets/generated/faces/sad.png":0,"/assets/generated/faces/scream.png":0,"/assets/generated/faces/shock.png":0,"/assets/generated/faces/sleep.png":0,"/assets/generated/faces/smug.png":0,"/assets/generated/faces/sob.png":0,"/assets/generated/faces/sus.png":0,"/assets/generated/faces/talk.png":0,"/assets/generated/faces/teary.png":0,"/assets/generated/faces/terror.png":0,"/assets/generated/faces/worried.png":0,"/assets/sfx/amb_house.wav":0,"/assets/sfx/amb_night.wav":0,"/assets/sfx/amb_park.wav":0,"/assets/sfx/amb_school_hall.wav":0,"/assets/sfx/amb_street.wav":0,"/assets/sfx/amb_suburb.wav":0,"/assets/sfx/bird_0.wav":0,"/assets/sfx/bird_1.wav":0,"/assets/sfx/bird_2.wav":0,"/assets/sfx/bird_3.wav":0,"/assets/sfx/bodyfall_0.wav":0,"/assets/sfx/bodyfall_1.wav":0,"/assets/sfx/bodyfall_2.wav":0,"/assets/sfx/bodyfall_3.wav":0,"/assets/sfx/bodyfall_4.wav":0,"/assets/sfx/bus_pass.wav":0,"/assets/sfx/cloth_0.wav":0,"/assets/sfx/cloth_1.wav":0,"/assets/sfx/cloth_2.wav":0,"/assets/sfx/cloth_3.wav":0,"/assets/sfx/cloth_4.wav":0,"/assets/sfx/cloth_5.wav":0,"/assets/sfx/crunch.wav":0,"/assets/sfx/door_close_0.wav":0,"/assets/sfx/door_close_1.wav":0,"/assets/sfx/door_close_2.wav":0,"/assets/sfx/door_close_3.wav":0,"/assets/sfx/door_open_0.wav":0,"/assets/sfx/door_open_1.wav":0,"/assets/sfx/fire_alarm.wav":0,"/assets/sfx/hit_soft_0.wav":0,"/assets/sfx/hit_soft_1.wav":0,"/assets/sfx/hit_soft_2.wav":0,"/assets/sfx/hit_soft_3.wav":0,"/assets/sfx/hit_soft_4.wav":0,"/assets/sfx/hit_soft_light_0.wav":0,"/assets/sfx/hit_soft_light_1.wav":0,"/assets/sfx/hit_soft_light_2.wav":0,"/assets/sfx/hit_soft_light_3.wav":0,"/assets/sfx/hit_soft_light_4.wav":0,"/assets/sfx/metal_0.wav":0,"/assets/sfx/metal_1.wav":0,"/assets/sfx/metal_2.wav":0,"/assets/sfx/metal_3.wav":0,"/assets/sfx/metal_4.wav":0,"/assets/sfx/metal_heavy_0.wav":0,"/assets/sfx/metal_heavy_1.wav":0,"/assets/sfx/metal_heavy_2.wav":0,"/assets/sfx/metal_heavy_3.wav":0,"/assets/sfx/metal_heavy_4.wav":0,"/assets/sfx/plate_0.wav":0,"/assets/sfx/plate_1.wav":0,"/assets/sfx/plate_2.wav":0,"/assets/sfx/plate_3.wav":0,"/assets/sfx/plate_4.wav":0,"/assets/sfx/punch_0.wav":0,"/assets/sfx/punch_1.wav":0,"/assets/sfx/punch_2.wav":0,"/assets/sfx/punch_3.wav":0,"/assets/sfx/punch_4.wav":0,"/assets/sfx/punch_light_0.wav":0,"/assets/sfx/punch_light_1.wav":0,"/assets/sfx/punch_light_2.wav":0,"/assets/sfx/punch_light_3.wav":0,"/assets/sfx/punch_light_4.wav":0,"/assets/sfx/step_carpet_0.wav":0,"/assets/sfx/step_carpet_1.wav":0,"/assets/sfx/step_carpet_2.wav":0,"/assets/sfx/step_carpet_3.wav":0,"/assets/sfx/step_carpet_4.wav":0,"/assets/sfx/step_concrete_0.wav":0,"/assets/sfx/step_concrete_1.wav":0,"/assets/sfx/step_concrete_2.wav":0,"/assets/sfx/step_concrete_3.wav":0,"/assets/sfx/step_concrete_4.wav":0,"/assets/sfx/step_grass_0.wav":0,"/assets/sfx/step_grass_1.wav":0,"/assets/sfx/step_grass_2.wav":0,"/assets/sfx/step_grass_3.wav":0,"/assets/sfx/step_grass_4.wav":0,"/assets/sfx/step_tile_0.wav":0,"/assets/sfx/step_tile_1.wav":0,"/assets/sfx/step_tile_2.wav":0,"/assets/sfx/step_tile_3.wav":0,"/assets/sfx/step_tile_4.wav":0,"/assets/sfx/step_tile_5.wav":0,"/assets/sfx/step_wood_0.wav":0,"/assets/sfx/step_wood_1.wav":0,"/assets/sfx/step_wood_2.wav":0,"/assets/sfx/step_wood_3.wav":0,"/assets/sfx/step_wood_4.wav":0,"/assets/sfx/ui_confirm_0.wav":0,"/assets/sfx/ui_confirm_1.wav":0,"/assets/sfx/ui_confirm_2.wav":0,"/assets/sfx/ui_confirm_3.wav":0,"/assets/sfx/ui_drop_0.wav":0,"/assets/sfx/ui_drop_1.wav":0,"/assets/sfx/ui_drop_2.wav":0,"/assets/sfx/ui_drop_3.wav":0,"/assets/sfx/ui_error_0.wav":0,"/assets/sfx/ui_error_1.wav":0,"/assets/sfx/ui_error_2.wav":0,"/assets/sfx/ui_error_3.wav":0,"/assets/sfx/ui_error_4.wav":0,"/assets/sfx/ui_error_5.wav":0,"/assets/sfx/ui_glitch_0.wav":0,"/assets/sfx/ui_glitch_1.wav":0,"/assets/sfx/ui_glitch_2.wav":0,"/assets/sfx/ui_glitch_3.wav":0,"/assets/sfx/ui_maximize_0.wav":0,"/assets/sfx/ui_maximize_1.wav":0,"/assets/sfx/ui_maximize_2.wav":0,"/assets/sfx/ui_maximize_3.wav":0,"/assets/sfx/ui_maximize_4.wav":0,"/assets/sfx/ui_maximize_5.wav":0,"/assets/sfx/ui_pop_0.wav":0,"/assets/sfx/ui_pop_1.wav":0,"/assets/sfx/ui_pop_2.wav":0,"/assets/sfx/ui_pop_3.wav":0,"/assets/sfx/ui_pop_4.wav":0,"/assets/sfx/ui_pop_5.wav":0,"/assets/sfx/ui_question_0.wav":0,"/assets/sfx/ui_question_1.wav":0,"/assets/sfx/ui_question_2.wav":0,"/assets/sfx/ui_question_3.wav":0,"/assets/sfx/ui_scratch_0.wav":0,"/assets/sfx/ui_scratch_1.wav":0,"/assets/sfx/ui_scratch_2.wav":0,"/assets/sfx/ui_scratch_3.wav":0,"/assets/sfx/ui_scratch_4.wav":0,"/assets/sfx/ui_toggle_0.wav":0,"/assets/sfx/ui_toggle_1.wav":0,"/assets/sfx/ui_toggle_2.wav":0,"/assets/sfx/ui_toggle_3.wav":0,"/assets/sfx/whoosh_0.wav":0,"/assets/sfx/whoosh_1.wav":0,"/assets/sfx/whoosh_2.wav":0,"/assets/sfx/wood_knock_0.wav":0,"/assets/sfx/wood_knock_1.wav":0,"/assets/sfx/wood_knock_2.wav":0,"/assets/sfx/wood_knock_3.wav":0,"/assets/sfx/wood_knock_4.wav":0});
$modulo("ease", ($M) => { let PRESETS, _FN, _cache, _extrema, _half_cos, _skew, back_in, back_inout, back_out, bell, cubic_out, elastic_out, expo, f, get, keyed, linear, math, name, quad_in, quad_out, register, smooth, spring;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get PRESETS() { return PRESETS; }, set PRESETS(v) { PRESETS = v; }, get _FN() { return _FN; }, set _FN(v) { _FN = v; }, get _cache() { return _cache; }, set _cache(v) { _cache = v; }, get _extrema() { return _extrema; }, set _extrema(v) { _extrema = v; }, get _half_cos() { return _half_cos; }, set _half_cos(v) { _half_cos = v; }, get _skew() { return _skew; }, set _skew(v) { _skew = v; }, get back_in() { return back_in; }, set back_in(v) { back_in = v; }, get back_inout() { return back_inout; }, set back_inout(v) { back_inout = v; }, get back_out() { return back_out; }, set back_out(v) { back_out = v; }, get bell() { return bell; }, set bell(v) { bell = v; }, get cubic_out() { return cubic_out; }, set cubic_out(v) { cubic_out = v; }, get elastic_out() { return elastic_out; }, set elastic_out(v) { elastic_out = v; }, get expo() { return expo; }, set expo(v) { expo = v; }, get f() { return f; }, set f(v) { f = v; }, get get() { return get; }, set get(v) { get = v; }, get keyed() { return keyed; }, set keyed(v) { keyed = v; }, get linear() { return linear; }, set linear(v) { linear = v; }, get math() { return math; }, set math(v) { math = v; }, get name() { return name; }, set name(v) { name = v; }, get quad_in() { return quad_in; }, set quad_in(v) { quad_in = v; }, get quad_out() { return quad_out; }, set quad_out(v) { quad_out = v; }, get register() { return register; }, set register(v) { register = v; }, get smooth() { return smooth; }, set smooth(v) { smooth = v; }, get spring() { return spring; }, set spring(v) { spring = v; }, }));
math = $imp("math");
linear = $f((u) => { return u;
 }, ["u"]);
smooth = $f((u) => { return (0.5 - (0.5 * math.cos($mul(math.pi, u))));
 }, ["u"]);
_half_cos = $f((u) => { return (0.5 - (0.5 * math.cos($mul(math.pi, $b.max(0.0, $b.min(1.0, u))))));
 }, ["u"]);
_skew = $f((u, snap) => { if ((snap === 1.0)) { return u;
}
return ((snap > 1) ? (1.0 - Math.pow((1.0 - u), snap)) : Math.pow(u, (1.0 / snap)));
 }, ["u", "snap"]);
back_inout = $f((u, s = 1.70158) => { let x; s = $mul(s, 1.525);
if ((u < 0.5)) { x = $mul(2, u);
return $mul(0.5, $mul($mul(x, x), $sub($mul((s + 1), x), s)));
}
x = ($mul(2, u) - 2);
return $mul(0.5, ($mul($mul(x, x), $add($mul((s + 1), x), s)) + 2));
 }, ["u", "s"]);
back_out = $f((u, s = 1.70158) => { let x; x = (u - 1);
return ($mul($mul(x, x), $add($mul((s + 1), x), s)) + 1);
 }, ["u", "s"]);
back_in = $f((u, s = 1.70158) => { return $mul($mul(u, u), $sub($mul((s + 1), u), s));
 }, ["u", "s"]);
elastic_out = $f((u, period = 0.3) => { if ((u <= 0)) { return 0.0;
}
if ((u >= 1)) { return 1.0;
}
return ((Math.pow(2, $mul((-10), u)) * math.sin(($mul((u - (period / 4)), $mul(2, math.pi)) / period))) + 1);
 }, ["u", "period"]);
_cache = $D([]);
_extrema = $f((a, ta, o, to, decay, n) => { let amp, h, i, k, pts, rest, $1; pts = [[0.0, 0.0]];
if (((a > 0.0001) && (ta > 0.0001))) { $m.append(pts, [ta, (-a)]);
}
if ((o > 0.0001)) { $m.append(pts, [to, (1.0 + o)]);
rest = (1.0 - to);
k = n;
if ((k > 0)) { h = (rest / (k + 1));
amp = o;
for ($1 of $it($b.range(1, (k + 1)))) { i = $1; amp = $mul(amp, (-decay));
$m.append(pts, [$add(to, $mul(h, i)), (1.0 + amp)]);
}
}
}
$m.append(pts, [1.0, 1.0]);
return pts;
 }, ["a", "ta", "o", "to", "decay", "n"]);
keyed = $f((u, a = 0.1, ta = 0.18, o = 0.12, to = 0.55, decay = 0.35, n = 1, snap = 1.0) => { let i, key, pts, travel, u0, u1, v0, v1, w, $1, $2, $3, $4, $5, $6, $7; if ((u <= 0)) { return 0.0;
}
if ((u >= 1)) { return 1.0;
}
key = [a, ta, o, to, decay, n];
pts = $m.get(_cache, key);
if ((pts == null)) { $1 = _extrema(a, ta, o, to, decay, n); pts = $1; $s(_cache, key, $1);
}
for ($2 of $it($b.range(1, $b.len(pts)))) { i = $2; $3 = $un($g(pts, i), 2); u1 = $3[0]; v1 = $3[1];
if (($cmp(u, u1) <= 0)) { $4 = $un($g(pts, (i - 1)), 2); u0 = $4[0]; v0 = $4[1];
w = (($cmp(u1, u0) > 0) ? ($sub(u, u0) / $sub(u1, u0)) : 1.0);
travel = ($T($6 = ($T($7 = (v0 <= 0.0)) ? (v1 >= 1.0) : $7)) ? $6 : ($T($5 = (i === 1)) ? ($b.len(pts) === 2) : $5));
if ($T(travel)) { w = _skew(w, snap);
}
return $add(v0, $mul($sub(v1, v0), _half_cos(w)));
}
}
return 1.0;
 }, ["u", "a", "ta", "o", "to", "decay", "n", "snap"]);
spring = $f((u, zeta = 0.45, freq = 2.2, a = 0.0, ta = 0.15) => { let tail, w, wd, x; if ((u <= 0)) { return 0.0;
}
if ((u >= 1)) { return 1.0;
}
w = $mul($mul(2, math.pi), freq);
wd = $mul(w, math.sqrt($b.max(1e-06, (1 - $mul(zeta, zeta)))));
x = (1 - (math.exp($mul($mul((-zeta), w), u)) * (math.cos($mul(wd, u)) + (($mul(zeta, w) / wd) * math.sin($mul(wd, u))))));
tail = (1 - (math.exp($mul((-zeta), w)) * (math.cos(wd) + (($mul(zeta, w) / wd) * math.sin(wd)))));
x = $add(x, $mul($mul((1 - tail), smooth(u)), Math.pow(u, 2)));
if ((a > 0)) { x = $sub(x, $mul($mul(a, math.sin($mul(math.pi, $b.min(1.0, (u / $mul(2, ta)))))), ($cmp(u, $mul(2, ta)) < 0)));
}
return x;
 }, ["u", "zeta", "freq", "a", "ta"]);
expo = $f((u, k = 5.0) => { return ((1 - math.exp($mul((-k), u))) / (1 - math.exp((-k))));
 }, ["u", "k"]);
bell = $f((u) => { return _half_cos(_skew(u, 1.6));
 }, ["u"]);
quad_out = $f((u) => { return (1 - Math.pow((1 - u), 2));
 }, ["u"]);
cubic_out = $f((u) => { return (1 - Math.pow((1 - u), 3));
 }, ["u"]);
quad_in = $f((u) => { return $mul(u, u);
 }, ["u"]);
PRESETS = $D([["out", $D([["fn", "quad_out"]])], ["cam", $D([["fn", "expo"], ["k", 5.0]])], ["camfast", $D([["fn", "expo"], ["k", 8.0]])], ["bell", $D([["fn", "bell"]])], ["cubicout", $D([["fn", "cubic_out"]])], ["in", $D([["fn", "quad_in"]])], ["linear", $D([["fn", "linear"]])], ["smooth", $D([["fn", "smooth"]])], ["back", $D([["fn", "back_inout"]])], ["backout", $D([["fn", "back_out"]])], ["elastic", $D([["fn", "elastic_out"]])], ["pop", $D([["fn", "keyed"], ["a", 0.1], ["ta", 0.18], ["o", 0.14], ["to", 0.52], ["decay", 0.35], ["n", 1], ["snap", 1.3]])], ["soft", $D([["fn", "keyed"], ["a", 0.06], ["ta", 0.2], ["o", 0.08], ["to", 0.6], ["decay", 0.3], ["n", 1], ["snap", 1.0]])], ["heavy", $D([["fn", "keyed"], ["a", 0.16], ["ta", 0.3], ["o", 0.06], ["to", 0.72], ["decay", 0.3], ["n", 1], ["snap", 1.0]])], ["snap", $D([["fn", "keyed"], ["a", 0.12], ["ta", 0.22], ["o", 0.2], ["to", 0.45], ["decay", 0.4], ["n", 2], ["snap", 1.6]])], ["wobble", $D([["fn", "keyed"], ["a", 0.05], ["ta", 0.15], ["o", 0.22], ["to", 0.4], ["decay", 0.45], ["n", 3], ["snap", 1.4]])], ["overshoot", $D([["fn", "keyed"], ["a", 0.0], ["ta", 0.0], ["o", 0.14], ["to", 0.55], ["decay", 0.35], ["n", 1], ["snap", 1.2]])], ["anticip", $D([["fn", "keyed"], ["a", 0.12], ["ta", 0.25], ["o", 0.0], ["to", 1.0], ["decay", 0.0], ["n", 0], ["snap", 1.0]])]]);
_FN = $D([["linear", linear], ["smooth", smooth], ["back_inout", back_inout], ["back_out", back_out], ["back_in", back_in], ["elastic_out", elastic_out], ["keyed", keyed], ["spring", spring], ["quad_out", quad_out], ["quad_in", quad_in], ["expo", expo], ["bell", bell], ["cubic_out", cubic_out]]);
get = $f((spec) => { let fn; if ($T($b.callable(spec))) { return spec;
}
if ((spec == null)) { spec = "pop";
}
if ($T($b.isinstance(spec, $b.str))) { spec = $g(PRESETS, spec);
}
spec = $D([...$ent(spec), ...[]]);
fn = $g(_FN, $m.pop(spec, "fn", "keyed"));
if (!$T(spec)) { return fn;
}
return $f((u) => { return $ck(fn, null, [u], [...$ent(spec)]);
 }, ["u"]);
 }, ["spec"]);
register = $f((...$a) => { const $k = $kw($a); let [name, $v, params] = $bind($a, $k, ["name"], 1, false);$m.setdefault(params, "fn", "keyed");
$s(PRESETS, name, params);
 }, ["name"], true);
});
$modulo("setinfo", ($M) => { let SETLIB, SETS, _load_setlib, get, json, os, surface;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get SETLIB() { return SETLIB; }, set SETLIB(v) { SETLIB = v; }, get SETS() { return SETS; }, set SETS(v) { SETS = v; }, get _load_setlib() { return _load_setlib; }, set _load_setlib(v) { _load_setlib = v; }, get get() { return get; }, set get(v) { get = v; }, get json() { return json; }, set json(v) { json = v; }, get os() { return os; }, set os(v) { os = v; }, get surface() { return surface; }, set surface(v) { surface = v; }, }));
json = $imp("json");
os = $imp("os");
SETS = $D([["baseplate", $D([["use", "abstract Roblox world, rule explainers, anything with no real place"], ["look", "day"], ["surface", "grass"], ["ambience", ["amb_park", 34]], ["stage", [(-20), (-20), 20, 20]], ["lanes", [[(-60), (-26), 60, (-26)], [(-60), 26, 60, 26]]], ["spots", []]])], ["baseplate_night", $D([["use", "night on the abstract baseplate"], ["look", "night"], ["surface", "grass"], ["ambience", ["amb_night", 30]], ["stage", [(-20), (-20), 20, 20]], ["lanes", []], ["spots", []]])], ["driveway", $D([["use", "home: someone's house, front yard, driveway, leaving for school in the morning, family"], ["look", "day"], ["surface", "concrete"], ["ambience", ["amb_suburb", 32]], ["regions", [[[(-90), (-26), (-8.5), 21.5], "grass"], [[8.5, (-26), 90, 21.5], "grass"]]], ["stage", [(-8), (-20), 8, 20]], ["lanes", [[(-90), 24, 90, 24], [(-90), 50, 90, 50]]], ["spots", []]])], ["school_front", $D([["use", "outside the school, walking to school, sidewalk, bus stop, arriving/leaving school, street"], ["look", "day"], ["surface", "concrete"], ["ambience", ["amb_street", 30]], ["regions", [[[(-200), 5.5, 200, 60], "grass"]]], ["stage", [(-30), (-4), 30, 4.5]], ["lanes", [[(-70), (-2.5), 70, (-2.5)], [(-70), 3.0, 70, 3.0]]], ["spots", [[(-16), (-1.5), 30], [(-13.5), (-2.5), (-60)], [18, 2.5, 200], [20, 1.0, 130]]]])], ["school_hall", $D([["use", "inside school: hallway, lockers, between classes, running in the hall, fire drill"], ["look", "hall"], ["surface", "tile"], ["ambience", ["amb_school_hall", 28]], ["stage", [(-50), (-5.5), 50, 5.5]], ["lanes", [[(-60), (-5.0), 60, (-5.0)], [(-60), 4.6, 60, 4.6]]], ["spots", [[(-14), (-6.2), 0], [(-12.2), (-6.0), (-40)], [15, (-6.2), 20], [17, (-6.1), (-30)], [24, 6.0, 180]]]])], ["school_hall_night", $D([["use", "the school hallway after hours: empty, lights off, moonlight"], ["look", "hall_night"], ["surface", "tile"], ["ambience", ["amb_house", 32]], ["stage", [(-50), (-5.5), 50, 5.5]], ["lanes", []], ["spots", []]])], ["cafeteria", $D([["use", "school cafeteria, lunch, lunch lady, food"], ["look", "hall"], ["surface", "tile"], ["ambience", ["amb_school_hall", 26]], ["stage", [(-14), (-3), 14, 4]], ["lanes", [[(-30), 9.5, 30, 9.5], [(-30), 3.5, (-8), 3.5]]], ["spots", [[(-12), 6.5, 160], [12, 7.5, 200], [9.5, 7.0, 150]]]])], ["bedroom", $D([["use", "kid's bedroom, mirror, getting ready, at home inside, thinking alone"], ["look", "room"], ["surface", "wood"], ["ambience", ["amb_house", 34]], ["regions", [[[(-4.5), (-6.5), 4.5, 2.5], "carpet"]]], ["stage", [(-6), (-8), 6, 6]], ["lanes", []], ["spots", []]])], ["park", $D([["use", "park, playground, outside fun, weekend"], ["look", "day"], ["surface", "grass"], ["ambience", ["amb_park", 28]], ["regions", [[[(-200), (-3), 200, 3], "concrete"]]], ["stage", [(-20), (-3), 20, 8]], ["lanes", [[(-70), 0.5, 70, 0.5], [(-70), (-16), 70, (-16)]]], ["spots", [[(-14), 10, 200], [16, 11, 160]]]])]]);
SETLIB = $m.join(os.path, os.path.dirname(os.path.dirname(os.path.abspath("/bounce/core/setinfo.py"))), "render", "setlib");
_load_setlib = $f(() => { let d, f, $1; if (!$T(os.path.isdir(SETLIB))) { return null;
}
for ($1 of $it(os.listdir(SETLIB))) { f = $1; if ($T($m.endswith(f, ".json"))) { d = json.load($ck($b.open, null, [$m.join(os.path, SETLIB, f)], [["encoding", "utf8"]]));
$s(d, "ambience", ($T($m.get(d, "ambience")) ? $b.tuple($g(d, "ambience")) : null));
$s(d, "lanes", (($x) => { const $r = []; let x, $1; for ($1 of $it($x)) { x = $1; $r.push($b.tuple(x)); } return $r; })($m.get(d, "lanes", [])));
$s(d, "spots", (($x) => { const $r = []; let x, $1; for ($1 of $it($x)) { x = $1; $r.push($b.tuple(x)); } return $r; })($m.get(d, "spots", [])));
$s(d, "regions", (($x) => { const $r = []; let r, $1; for ($1 of $it($x)) { r = $1; $r.push([$b.tuple($g(r, 0)), $g(r, 1)]); } return $r; })($m.get(d, "regions", [])));
$m.setdefault(SETS, $sl(f, null, (-5), null), d);
}
}
 }, []);
get = $f((name) => { let base; if ($in(name, SETS)) { return $g(SETS, name);
}
base = $g($m.rsplit(name, "_", 1), 0);
return $m.get(SETS, base, $g(SETS, "baseplate"));
 }, ["name"]);
_load_setlib();
surface = $f((name, x, y) => { let info, kind, x0, x1, y0, y1, $1, $2, $3; info = get(name);
for ($1 of $it($m.get(info, "regions", []))) { $2 = $un($1, 2); $3 = $un($2[0], 4); x0 = $3[0]; y0 = $3[1]; x1 = $3[2]; y1 = $3[3]; kind = $2[1]; if (((($cmp(x0, x) <= 0) && ($cmp(x, x1) <= 0)) && (($cmp(y0, y) <= 0) && ($cmp(y, y1) <= 0)))) { return kind;
}
}
return $g(info, "surface");
 }, ["name", "x", "y"]);
});
$modulo("propinfo", ($M) => { let HAND, PROPS, SEATS, SURFACES, SWING_SEATS, grip, place_on, seat, size;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get HAND() { return HAND; }, set HAND(v) { HAND = v; }, get PROPS() { return PROPS; }, set PROPS(v) { PROPS = v; }, get SEATS() { return SEATS; }, set SEATS(v) { SEATS = v; }, get SURFACES() { return SURFACES; }, set SURFACES(v) { SURFACES = v; }, get SWING_SEATS() { return SWING_SEATS; }, set SWING_SEATS(v) { SWING_SEATS = v; }, get grip() { return grip; }, set grip(v) { grip = v; }, get place_on() { return place_on; }, set place_on(v) { place_on = v; }, get seat() { return seat; }, set seat(v) { seat = v; }, get size() { return size; }, set size(v) { size = v; }, }));
PROPS = $D([["controller", $D([["size", [1.4, 0.8, 0.45]], ["hand", true]])], ["mug", $D([["size", [0.9, 0.7, 0.9]], ["hand", true]])], ["knife", $D([["size", [0.25, 2.0, 0.12]], ["hand", true]])], ["soda", $D([["size", [0.55, 0.55, 1.0]], ["hand", true]])], ["toothbrush", $D([["size", [0.18, 1.5, 0.2]], ["hand", true]])], ["ticket", $D([["size", [1.0, 0.04, 0.55]], ["hand", true]])], ["remote", $D([["size", [0.4, 1.3, 0.18]], ["hand", true]])], ["cookie", $D([["size", [0.6, 0.6, 0.15]], ["hand", true]])], ["pizza_slice", $D([["size", [1.0, 1.4, 0.15]], ["hand", true]])], ["homework", $D([["size", [1.3, 1.7, 0.12]], ["hand", true]])], ["phone", $D([["size", [0.55, 0.12, 0.95]], ["hand", true]])], ["camera", $D([["size", [1.0, 0.6, 0.65]], ["hand", true]])], ["lamp", $D([["size", [1.4, 1.4, 3.2]]])], ["lamp_broken", $D([["size", [3.0, 2.4, 0.6]]])], ["mud", $D([["size", [4.5, 3.5, 0.06]]])], ["cookie_jar", $D([["size", [1.3, 1.3, 1.7]]])], ["plates_broken", $D([["size", [3.2, 2.6, 0.2]]])], ["plate_stack", $D([["size", [1.6, 1.6, 0.7]]])], ["pizza_box", $D([["size", [2.4, 2.4, 0.5]], ["hand", true]])], ["nest", $D([["size", [1.8, 1.8, 0.7]]])], ["night_light", $D([["size", [0.5, 0.25, 0.7]]])], ["homework_desk", $D([["size", [2.2, 1.6, 0.2]]])], ["console", $D([["size", [3.0, 1.6, 2.6]]])], ["skateboard", $D([["size", [0.9, 2.8, 0.45]]])], ["bike", $D([["size", [0.7, 4.6, 3.0]]])], ["swing_set", $D([["size", [10.0, 4.0, 7.0]]])], ["bleachers", $D([["size", [12.0, 6.0, 4.5]]])], ["stairs", $D([["size", [5.0, 6.0, 3.0]]])], ["remote_floor", $D([["size", [0.4, 1.3, 0.18]]])], ["tray", $D([["size", [1.8, 1.3, 0.55]], ["hand", true]])], ["marker", $D([["size", [0.5, 0.5, 2.7]], ["hand", true]])], ["pool_noodle", $D([["size", [0.64, 5.0, 0.64]], ["hand", true], ["grip", [0.0, 0.0, (-1.7)]]])], ["oven_mitt", $D([["size", [0.9, 0.7, 1.0]], ["hand", true]])], ["mailbag", $D([["size", [1.5, 0.6, 1.4]], ["hand", true]])], ["microphone", $D([["size", [1.2, 1.2, 4.9]]])], ["soccer_ball", $D([["size", [1.3, 1.3, 1.3]]])], ["cereal_bowl", $D([["size", [1.6, 1.6, 0.7]], ["hand", true]])], ["wedding_arch", $D([["size", [8.0, 1.0, 7.8]]])], ["rocking_chair", $D([["size", [2.2, 2.8, 4.0]]])], ["shelf_photo", $D([["size", [3.0, 0.9, 1.4]]])], ["sandbox", $D([["size", [9.0, 8.4, 0.9]]])], ["slide", $D([["size", [3.0, 11.0, 6.4]]])], ["jungle_gym", $D([["size", [6.4, 3.4, 5.0]]])], ["exam_bed", $D([["size", [2.7, 6.1, 3.2]]])], ["medical_cabinet", $D([["size", [4.1, 1.7, 5.2]]])], ["maze_door", $D([["size", [7.4, 2.0, 36.0]]])], ["maze_slab", $D([["size", [16.0, 3.0, 36.0]]])], ["door_leaf", $D([["size", [3.6, 0.4, 5.6]]])], ["statue_broken", $D([["size", [4.4, 4.4, 8.4]]])], ["puddle", $D([["size", [4.4, 4.4, 0.1]]])], ["fallen_slab", $D([["size", [9.0, 7.0, 7.5]]])], ["map_paper", $D([["size", [1.5, 0.05, 1.15]], ["hand", true]])], ["map_stack", $D([["size", [2.6, 2.0, 9.8]]])], ["map_pile", $D([["size", [3.0, 2.0, 0.4]]])], ["pizza_box_open", $D([["size", [2.4, 2.4, 2.6]], ["hand", true]])], ["finish_ribbon", $D([["size", [8.4, 0.6, 4.8]]])], ["note", $D([["size", [1.2, 0.05, 1.5]], ["hand", true]])], ["potato_chip", $D([["size", [1.5, 0.6, 1.3]], ["hand", true]])], ["chip_mountain", $D([["size", [11.0, 8.0, 7.0]]])], ["soup_bowl", $D([["size", [1.6, 1.6, 0.75]], ["hand", true]])], ["alarm_light", $D([["size", [1.7, 1.2, 6.6]]])], ["big_door_l", $D([["size", [7.9, 0.5, 8.6]]])], ["big_door_r", $D([["size", [7.9, 0.5, 8.6]]])], ["dark_doorway", $D([["size", [15.9, 0.2, 8.7]]])], ["cardboard_zero", $D([["size", [2.3, 0.3, 1.5]]])], ["cake_whole", $D([["size", [2.7, 2.7, 4.1]]])], ["cake_eaten", $D([["size", [2.7, 2.7, 3.1]]])], ["cream_pie", $D([["size", [1.9, 1.9, 1.1]], ["hand", true]])], ["cream_splat", $D([["size", [3.4, 3.4, 0.3]]])], ["cloud", $D([["size", [7.0, 3.2, 3.3]]])], ["shadow_sack", $D([["size", [5.0, 5.0, 3.6]]])], ["shadow_sack_full", $D([["size", [5.0, 5.0, 5.2]]])]]);
HAND = (($x) => { const $r = $b.set(); let k, v, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); k = $2[0]; v = $2[1]; if (!$T($m.get(v, "hand"))) continue; $r.add(k); } return $r; })($m.items(PROPS));
SURFACES = $D([["dining_room", $D([["dining_table", [(-10.0), (-8.4), 10.0, (-3.6), 3.05]]])], ["bedroom", $D([["desk", [8.7, (-0.5), 11.6, 5.3, 3.15]], ["bed", [(-11.4), (-8.0), (-5.4), 2.0, 2.5]]])], ["cafeteria", $D([["caf_table_l", [(-26.0), 3.8, (-17.0), 6.2, 3.1]], ["caf_table_r", [17.0, 3.8, 26.0, 6.2, 3.1]]])], ["map_room", $D([["desk", [(-4.0), (-4.4), 4.0, (-1.6), 3.1]]])]]);
SEATS = $D([["dining_room", (($x) => { const $r = $D(); let i, x, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); i = $2[0]; x = $2[1]; $r.set($fmt("chair%d", (i + 1), false), [x, (-10.0), 0.0, 1.55]); } return $r; })($b.enumerate([(-8), (-4), 0, 4, 8]))], ["park", (($x) => { const $r = $D(); let i, x, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); i = $2[0]; x = $2[1]; $r.set($fmt("bench%d", (i + 1), false), [x, (-4.6), 0.0, 1.45]); } return $r; })($b.enumerate([(-22.0), (-6.0), 10.0, 34.0]))], ["school_front", $D([["bench", [30.0, 3.9, 0.0, 1.6]]])], ["bedroom", $D([["bed", [(-5.9), (-3.0), (-90.0), 2.5]]])], ["map_room", $D([["chair", [0.0, (-6.4), 0.0, 1.6]]])]]);
SWING_SEATS = [[(-2.2), 0.0], [2.2, 0.0]];
seat = (($d0) => $f((set_name, name, props = $d0) => { let c, h, k, math, ox, oy, p, s, sc, x, y, yaw, $1, $2, $3, $4, $5, $6, $7, $8, $9; math = $imp("math");
if ($T($m.startswith(name, "swing"))) { k = ($b.int(($T($1 = $sl(name, 5, null, null)) ? $1 : 1)) - 1);
for ($2 of $it(props)) { p = $2; if (($m.get(p, "prop") === "swing_set")) { sc = $m.get(p, "scale", 1.0);
$3 = $mul($g($g(SWING_SEATS, k), 0), sc); $4 = $mul($g($g(SWING_SEATS, k), 1), sc); ox = $3; oy = $4;
$5 = math.cos(math.radians($m.get(p, "yaw", 0))); $6 = math.sin(math.radians($m.get(p, "yaw", 0))); c = $5; s = $6;
$7 = $sub($add($g($g(p, "pos"), 0), $mul(ox, c)), $mul(oy, s)); $8 = $add($add($g($g(p, "pos"), 1), $mul(ox, s)), $mul(oy, c)); x = $7; y = $8;
return $D([["x", x], ["y", y], ["yaw", $m.get(p, "yaw", 0)], ["h", $mul(1.66, sc)]]);
}
}
throw $b.ValueError($fmt("sit on %r: the beat has no swing_set prop", name, false));
}
$9 = $un($g($g(SEATS, set_name), name), 4); x = $9[0]; y = $9[1]; yaw = $9[2]; h = $9[3];
return $D([["x", x], ["y", y], ["yaw", yaw], ["h", h]]);
 }, ["set_name", "name", "props"]))([]);
grip = $f((name) => { let info, loc, sx, sy, sz, $1; info = $m.get(PROPS, name, $D([]));
$1 = $un($m.get(info, "size", [0.5, 0.5, 0.5]), 3); sx = $1[0]; sy = $1[1]; sz = $1[2];
loc = $m.get(info, "grip", [0.0, (((-sz) * 0.5) + 0.25), ((-1.6) - $b.max(0.0, ((sy / 2) - 0.35)))]);
return [loc, $m.get(info, "hold_rot", [(-90.0), 0.0, 0.0])];
 }, ["name"]);
size = $f((name) => { return $g($g(PROPS, name), "size");
 }, ["name"]);
place_on = $f((set_name, on, x = null, y = null) => { let x0, x1, y0, y1, z, $1; $1 = $un($g($g(SURFACES, set_name), on), 5); x0 = $1[0]; y0 = $1[1]; x1 = $1[2]; y1 = $1[3]; z = $1[4];
x = ((x == null) ? ($add(x0, x1) / 2) : $b.min($b.max(x, (x0 + 0.5)), (x1 - 0.5)));
y = ((y == null) ? ($add(y0, y1) / 2) : $b.min($b.max(y, (y0 + 0.5)), (y1 - 0.5)));
return [x, y, z];
 }, ["set_name", "on", "x", "y"]);
});
$modulo("anim", ($M) => { let ALL, Actor, CAM_FLOOR, CHANNELS, Camera, Channel, DEFAULT, E, F30, GROUPS, JOINT_ORDER, PARTS, SPRING_CLASS, SPRING_DEFAULT, Scene, TORSO_H, _euler, _expand, _hide_blocking_extras, _mm, _mv, _rx, _ry, _rz, body_points, drift, euler_matrix, joint_eulers, joint_matrix, json, lowest_point, mat_mul, mat_vec, math, os, save, shake, sys, $1, $2, $3, $4, $5, $6;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get ALL() { return ALL; }, set ALL(v) { ALL = v; }, get Actor() { return Actor; }, set Actor(v) { Actor = v; }, get CAM_FLOOR() { return CAM_FLOOR; }, set CAM_FLOOR(v) { CAM_FLOOR = v; }, get CHANNELS() { return CHANNELS; }, set CHANNELS(v) { CHANNELS = v; }, get Camera() { return Camera; }, set Camera(v) { Camera = v; }, get Channel() { return Channel; }, set Channel(v) { Channel = v; }, get DEFAULT() { return DEFAULT; }, set DEFAULT(v) { DEFAULT = v; }, get E() { return E; }, set E(v) { E = v; }, get F30() { return F30; }, set F30(v) { F30 = v; }, get GROUPS() { return GROUPS; }, set GROUPS(v) { GROUPS = v; }, get JOINT_ORDER() { return JOINT_ORDER; }, set JOINT_ORDER(v) { JOINT_ORDER = v; }, get PARTS() { return PARTS; }, set PARTS(v) { PARTS = v; }, get SPRING_CLASS() { return SPRING_CLASS; }, set SPRING_CLASS(v) { SPRING_CLASS = v; }, get SPRING_DEFAULT() { return SPRING_DEFAULT; }, set SPRING_DEFAULT(v) { SPRING_DEFAULT = v; }, get Scene() { return Scene; }, set Scene(v) { Scene = v; }, get TORSO_H() { return TORSO_H; }, set TORSO_H(v) { TORSO_H = v; }, get _euler() { return _euler; }, set _euler(v) { _euler = v; }, get _expand() { return _expand; }, set _expand(v) { _expand = v; }, get _hide_blocking_extras() { return _hide_blocking_extras; }, set _hide_blocking_extras(v) { _hide_blocking_extras = v; }, get _mm() { return _mm; }, set _mm(v) { _mm = v; }, get _mv() { return _mv; }, set _mv(v) { _mv = v; }, get _rx() { return _rx; }, set _rx(v) { _rx = v; }, get _ry() { return _ry; }, set _ry(v) { _ry = v; }, get _rz() { return _rz; }, set _rz(v) { _rz = v; }, get body_points() { return body_points; }, set body_points(v) { body_points = v; }, get drift() { return drift; }, set drift(v) { drift = v; }, get euler_matrix() { return euler_matrix; }, set euler_matrix(v) { euler_matrix = v; }, get joint_eulers() { return joint_eulers; }, set joint_eulers(v) { joint_eulers = v; }, get joint_matrix() { return joint_matrix; }, set joint_matrix(v) { joint_matrix = v; }, get json() { return json; }, set json(v) { json = v; }, get lowest_point() { return lowest_point; }, set lowest_point(v) { lowest_point = v; }, get mat_mul() { return mat_mul; }, set mat_mul(v) { mat_mul = v; }, get mat_vec() { return mat_vec; }, set mat_vec(v) { mat_vec = v; }, get math() { return math; }, set math(v) { math = v; }, get os() { return os; }, set os(v) { os = v; }, get save() { return save; }, set save(v) { save = v; }, get shake() { return shake; }, set shake(v) { shake = v; }, get sys() { return sys; }, set sys(v) { sys = v; }, }));
json = $imp("json");
math = $imp("math");
os = $imp("os");
sys = $imp("sys");
E = $imp("ease");
GROUPS = ["root", "torso", "head", "larm", "rarm", "lleg", "rleg"];
CHANNELS = $D([["root", ["x", "y", "z", "yaw", "ground", "pivot"]], ["torso", ["pitch", "roll", "twist"]], ["head", ["nod", "turn", "tilt"]], ["larm", ["swing", "raise", "twist"]], ["rarm", ["swing", "raise", "twist"]], ["lleg", ["swing", "raise", "twist"]], ["rleg", ["swing", "raise", "twist"]]]);
DEFAULT = $D([["root.ground", 1.0]]);
F30 = (1 / 30.0);
CAM_FLOOR = 0.3;
SPRING_CLASS = $D([["light", [(1 / 6.5), 0.7, 1.0]], ["pop", [(1 / 3.2), 0.55, 1.8]], ["heavy", [(1 / 2.17), 1.28, 4.55]], ["std", [(5 * (1 / 30.0)), 0.45, 0.0]]]);
SPRING_DEFAULT = $D([["root", null], ["root.z", [$mul(5, F30), 0.5]], ["root.yaw", [$mul(5, F30), 0.55]], ["torso", [$mul(5, F30), 0.5]], ["head", [$mul(5, F30), 0.4]], ["larm", [$mul(5, F30), 0.45]], ["rarm", [$mul(5, F30), 0.45]], ["lleg", [$mul(5, F30), 0.55]], ["rleg", [$mul(5, F30), 0.55]]]);
ALL = (($x) => { const $r = []; let c, g, $1, $2; for ($1 of $it($x)) { g = $1;for ($2 of $it($g(CHANNELS, g))) { c = $2; $r.push($fmt("%s.%s", [g, c], true)); } } return $r; })(GROUPS);
{ class $C { constructor(...a) { this.__init__?.(...a); } }
$C.prototype.__init__ = $f(function (default$ = 0.0) { const self = this; self.keys = [];
self.default$ = default$;
 }, ["default"]);
$C.prototype.key = $f(function (t, v, ease = "smooth") { const self = this; let f, ks; f = E.get(ease);
ks = (($x) => { const $r = []; let k, $1; for ($1 of $it($x)) { k = $1; if (!($b.abs($sub($g(k, 0), t)) > 1e-06)) continue; $r.push(k); } return $r; })(self.keys);
$m.append(ks, [t, $b.float(v), f]);
$m.sort(ks, $f((k) => { return $g(k, 0);
 }, ["k"]), false);
self.keys = ks;
 }, ["t", "v", "ease"]);
$C.prototype.sample = $f(function (t) { const self = this; let _, f, hi, ks, lo, mid, t0, t1, u, v0, v1, $1, $2, $3, $4; ks = self.keys;
if (!$T(ks)) { return self.default$;
}
if (($cmp(t, $g($g(ks, 0), 0)) <= 0)) { return $g($g(ks, 0), 1);
}
if (($cmp(t, $g($g(ks, (-1)), 0)) >= 0)) { return $g($g(ks, (-1)), 1);
}
$1 = 0; $2 = ($b.len(ks) - 1); lo = $1; hi = $2;
while (($sub(hi, lo) > 1)) { mid = Math.floor($add(lo, hi) / 2);
if (($cmp($g($g(ks, mid), 0), t) <= 0)) { lo = mid;
} else { hi = mid;
}
}
$3 = $un($g(ks, lo), 3); t0 = $3[0]; v0 = $3[1]; _ = $3[2];
$4 = $un($g(ks, hi), 3); t1 = $4[0]; v1 = $4[1]; f = $4[2];
u = ($sub(t, t0) / $sub(t1, t0));
return $add(v0, $mul($sub(v1, v0), f(u)));
 }, ["t"]);
Channel = $class($C); }
_expand = $f((pose) => { let c, g, k, lv, out, pair, rv, v, $1, $2, $3, $4; out = $D([]);
for ($1 of $it($m.items(pose))) { $2 = $un($1, 2); k = $2[0]; v = $2[1]; $3 = $un($m.split(k, "."), 2); g = $3[0]; c = $3[1];
pair = $m.get($D([["arms", ["larm", "rarm"]], ["legs", ["lleg", "rleg"]]]), g);
if ($T(pair)) { $4 = $un(($T($b.isinstance(v, [$b.tuple, $b.list])) ? v : [v, v]), 2); lv = $4[0]; rv = $4[1];
$s(out, $fmt("%s.%s", [$g(pair, 0), c], true), lv);
$s(out, $fmt("%s.%s", [$g(pair, 1), c], true), rv);
} else { $s(out, k, v);
}
}
return out;
 }, ["pose"]);
{ class $C { constructor(...a) { this.__init__?.(...a); } }
$C.prototype.__init__ = $f(function (name, avatar = null, x = 0.0, y = 0.0, yaw = 0.0, lag = null) { const self = this; let $1; self.name = name;
self.avatar = ($T($1 = avatar) ? $1 : name);
self.ch = (($x) => { const $r = $D(); let c, $1; for ($1 of $it($x)) { c = $1; $r.set(c, Channel($m.get(DEFAULT, c, 0.0))); } return $r; })(ALL);
$g(self.ch, "root.x").default$ = x;
$g(self.ch, "root.y").default$ = y;
$g(self.ch, "root.yaw").default$ = yaw;
self.lag = $D([["root", 0.0], ["torso", 0.0], ["head", F30], ["larm", F30], ["rarm", F30], ["lleg", 0.0], ["rleg", 0.0]]);
if ($T(lag)) { $m.update(self.lag, lag);
}
self.spring = $D([...$ent(SPRING_DEFAULT), ...[]]);
self._sim = $D([]);
self.spring_keys = $D([]);
self.pitch_legs = 0.0;
self.pivot_z = (-1.0);
self._nospring = $D([]);
self.layers = [];
self.face_keys = [];
self.events = [];
self.visible = [[0.0, true]];
 }, ["name", "avatar", "x", "y", "yaw", "lag"]);
$C.prototype.value = $f(function (c, t) { const self = this; return $g(self.ch, c).sample(t);
 }, ["c", "t"]);
$C.prototype.key = $f(function (t, pose, ease = "smooth") { const self = this; let c, v, $1, $2; for ($1 of $it($m.items(_expand(pose)))) { $2 = $un($1, 2); c = $2[0]; v = $2[1]; $g(self.ch, c).key(t, v, ease);
}
return self;
 }, ["t", "pose", "ease"]);
$C.prototype.move = $f(function (t, dur, pose, ease = "smooth", hold = true) { const self = this; let c, v, $1, $2, $3; pose = _expand(pose);
if ($T(hold)) { for ($1 of $it(pose)) { c = $1; $g(self.ch, c).key(t, $g(self.ch, c).sample(t), "smooth");
}
}
for ($2 of $it($m.items(pose))) { $3 = $un($2, 2); c = $3[0]; v = $3[1]; $g(self.ch, c).key($add(t, dur), v, ease);
}
return $add(t, dur);
 }, ["t", "dur", "pose", "ease", "hold"]);
$C.prototype.hold = $f(function (t, channels = null) { const self = this; let c, $1, $2; for ($1 of $it(($T($2 = channels) ? $2 : ALL))) { c = $1; $g(self.ch, c).key(t, $g(self.ch, c).sample(t), "smooth");
}
 }, ["t", "channels"]);
$C.prototype._pivot_offset = $f(function (t, pv) { const self = this; let T, _, dx, dy, hx, hy, p, yw, $1, $2, $3; p = (($x) => { const $r = $D(); let c, $1; for ($1 of $it($x)) { c = $1; $r.set(c, $g(self.ch, c).sample(t)); } return $r; })(ALL);
T = _euler($g(joint_eulers(p), "Torso"));
$1 = $un(_mv(T, [0, 0, self.pivot_z]), 3); hx = $1[0]; hy = $1[1]; _ = $1[2];
$2 = $mul((-hx), pv); $3 = $mul((-hy), pv); dx = $2; dy = $3;
yw = math.radians($g(p, "root.yaw"));
return [$sub($mul(dx, math.cos(yw)), $mul(dy, math.sin(yw))), $add($mul(dx, math.sin(yw)), $mul(dy, math.cos(yw)))];
 }, ["t", "pv"]);
$C.prototype.set_pivot = $f(function (t, value) { const self = this; let c, ch, d, dx, dy, nx, ny, old, ox, oy, $1, $2, $3, $4, $5, $6; old = $g(self.ch, "root.pivot").sample(t);
$1 = $un(self._pivot_offset(t, old), 2); ox = $1[0]; oy = $1[1];
$2 = $un(self._pivot_offset(t, value), 2); nx = $2[0]; ny = $2[1];
$3 = $sub(ox, nx); $4 = $sub(oy, ny); dx = $3; dy = $4;
for ($5 of $it([["root.x", dx], ["root.y", dy]])) { $6 = $un($5, 2); c = $6[0]; d = $6[1]; ch = $g(self.ch, c);
if (!$T(ch.keys)) { ch.key(0.0, ch.default$, "smooth");
}
ch.key((t - 0.0001), ch.sample((t - 0.0001)), "smooth");
ch.keys = (($x) => { const $r = []; let f, kt, v, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 3); kt = $2[0]; v = $2[1]; f = $2[2]; $r.push([kt, (($cmp(kt, (t - 1e-05)) >= 0) ? $add(v, d) : v), f]); } return $r; })(ch.keys);
if (!$T($b.any((($x) => { const $r = []; let _, kt, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 3); kt = $2[0]; _ = $2[1]; _ = $2[2]; $r.push(($b.abs($sub(kt, t)) < 1e-05)); } return $r; })(ch.keys)))) { ch.key(t, $add(ch.sample((t - 0.0001)), d), "linear");
}
}
$g(self.ch, "root.pivot").key((t - 0.0001), old, "linear");
$g(self.ch, "root.pivot").key(t, value, "linear");
 }, ["t", "value"]);
$C.prototype.spring_at = $f(function (t, channels, spec) { const self = this; let c, $1; if ($T($b.isinstance(channels, $b.str))) { channels = [channels];
}
for ($1 of $it(channels)) { c = $1; $m.append($m.setdefault(self.spring_keys, c, []), [t, spec]);
$m.sort($g(self.spring_keys, c), $f((k) => { return $g(k, 0);
 }, ["k"]), false);
}
 }, ["t", "channels", "spec"]);
$C.prototype._spec_at = $f(function (c, t) { const self = this; let cur, found, key, ks, sp, tt, $1, $2, $3, $4, $5; for ($1 of $it([c, $g($m.split(c, "."), 0)])) { key = $1; ks = $m.get(self.spring_keys, key);
if ($T(ks)) { cur = null;
found = false;
for ($2 of $it(ks)) { $3 = $un($2, 2); tt = $3[0]; sp = $3[1]; if (($cmp(tt, t) <= 0)) { $4 = sp; $5 = true; cur = $4; found = $5;
}
}
if ($T(found)) { return cur;
}
}
}
return self.spring_of(c);
 }, ["c", "t"]);
$C.prototype.nospring = $f(function (channels, t0, t1) { const self = this; let _, c, cc, flat, g, gg, n, pairs, $1, $2, $3, $4, $5; if ($T($b.isinstance(channels, $b.str))) { channels = [channels];
}
pairs = $D([["arms", ["larm", "rarm"]], ["legs", ["lleg", "rleg"]]]);
flat = [];
for ($1 of $it(channels)) { c = $1; $2 = $un($m.partition(c, "."), 3); g = $2[0]; _ = $2[1]; n = $2[2];
for ($3 of $it($m.get(pairs, g, [g]))) { gg = $3; $m.append(flat, ($T(n) ? $add($add(gg, "."), n) : gg));
}
}
for ($4 of $it(flat)) { c = $4; for ($5 of $it(($in(".", c) ? [c] : (($x) => { const $r = []; let n, $1; for ($1 of $it($x)) { n = $1; $r.push($fmt("%s.%s", [c, n], true)); } return $r; })($g(CHANNELS, c))))) { cc = $5; $m.append($m.setdefault(self._nospring, cc, []), [t0, t1]);
}
}
 }, ["channels", "t0", "t1"]);
$C.prototype.face = $f(function (t, name) { const self = this; $m.append(self.face_keys, [t, name]);
$m.sort(self.face_keys);
 }, ["t", "name"]);
$C.prototype.show = $f(function (t, on = true) { const self = this; self.visible = $add((($x) => { const $r = []; let v, $1; for ($1 of $it($x)) { v = $1; if (!($b.abs($sub($g(v, 0), t)) > 1e-09)) continue; $r.push(v); } return $r; })(self.visible), [[t, on]]);
$m.sort(self.visible);
 }, ["t", "on"]);
$C.prototype.layer = $f(function (fn) { const self = this; $m.append(self.layers, fn);
return fn;
 }, ["fn"]);
$C.prototype.spring_of = $f(function (c) { const self = this; if ($in(c, self.spring)) { return $g(self.spring, c);
}
return $m.get(self.spring, $g($m.split(c, "."), 0));
 }, ["c"]);
$C.prototype.prepare = $f(function (duration, rate = 480) { const self = this; let acc, arr, c, cur, dt, i, k, kick, lag, n, nx, prev, resolve, sp, tgt, v, varying, w, win, wins, x, zeta, $1, $2, $3, $4, $5, $6, $7; self._sim = $D([]);
n = ($b.int($mul(duration, rate)) + 2);
dt = (1.0 / rate);
resolve = $f((sp) => { if ($T($b.isinstance(sp, $b.str))) { sp = $g(SPRING_CLASS, sp);
}
if (!$T(sp)) { return null;
}
return [($mul(2, math.pi) / $g(sp, 0)), $g(sp, 1), (($b.len(sp) > 2) ? $g(sp, 2) : 0.0)];
 }, ["sp"]);
for ($1 of $it(ALL)) { c = $1; varying = ($T($2 = $in(c, self.spring_keys)) ? $2 : $in($g($m.split(c, "."), 0), self.spring_keys));
sp = self.spring_of(c);
if (((!$T(sp) && !$T(varying)) || !$T($g(self.ch, c).keys))) { continue;
}
cur = resolve(sp);
$3 = $un(($T(cur) ? cur : [1.0, 1.0, 0.0]), 3); w = $3[0]; zeta = $3[1]; kick = $3[2];
lag = $m.get(self.lag, $g($m.split(c, "."), 0), 0.0);
x = $g(self.ch, c).sample((-lag));
prev = x;
v = 0.0;
arr = [x];
wins = $m.get(self._nospring, c, []);
for ($4 of $it($b.range(1, n))) { i = $4; tgt = $g(self.ch, c).sample($sub($mul(i, dt), lag));
if ($T(varying)) { cur = resolve(self._spec_at(c, $mul(i, dt)));
if ((cur == null)) { v = ($sub(tgt, x) / dt);
$5 = tgt; x = $5; prev = $5;
$m.append(arr, x);
continue;
}
$6 = $un(cur, 3); w = $6[0]; zeta = $6[1]; kick = $6[2];
}
if ($T(wins)) { win = $b.next((($x) => { const $r = []; let a0, a1, $1, $2, $3; for ($1 of $it($x)) { $2 = $un($1, 2); a0 = $2[0]; a1 = $2[1]; if (!(($cmp(a0, ($3 = $mul(i, dt))) <= 0) && ($cmp($3, a1) <= 0))) continue; $r.push([a0, a1]); } return $r; })(wins), null);
if ($T(win)) { k = $b.min(1.0, (($sub($mul(i, dt), $g(win, 0)) / (1.5 / 30.0)) + $mul(dt, 30)));
nx = $add(x, $mul($sub(tgt, x), k));
v = ($sub(nx, x) / dt);
$7 = nx; x = $7; prev = $7;
$m.append(arr, x);
continue;
}
}
if ($T(kick)) { v = $iadd(v, $mul($mul(kick, w), $sub(tgt, prev)));
}
prev = tgt;
acc = $sub($mul($mul(w, w), $sub(tgt, x)), $mul($mul($mul(2, zeta), w), v));
v = $iadd(v, $mul(acc, dt));
x = $iadd(x, $mul(v, dt));
$m.append(arr, x);
}
$s(self._sim, c, [rate, arr]);
}
 }, ["duration", "rate"]);
$C.prototype._raw = $f(function (c, t) { const self = this; let arr, f, i, k, rate, s, $1; s = $m.get(self._sim, c);
if ($T(s)) { $1 = $un(s, 2); rate = $1[0]; arr = $1[1];
f = $mul(t, rate);
i = $b.int(math.floor(f));
if ((i < 0)) { return $g(arr, 0);
}
if ((i >= ($b.len(arr) - 1))) { return $g(arr, (-1));
}
k = $sub(f, i);
return $add($mul($g(arr, i), (1 - k)), $mul($g(arr, (i + 1)), k));
}
return $g(self.ch, c).sample($sub(t, $m.get(self.lag, $g($m.split(c, "."), 0), 0.0)));
 }, ["c", "t"]);
$C.prototype.sample = $f(function (t) { const self = this; let c, cc, fn, k, out, v, vv, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11; out = $D([]);
for ($1 of $it(ALL)) { c = $1; $s(out, c, self._raw(c, t));
}
if ($T(self.pitch_legs)) { k = $mul(self.pitch_legs, $g(out, "torso.pitch"));
$2 = out; $3 = "lleg.swing"; $s($2, $3, $iadd($g($2, $3), k));
$4 = out; $5 = "rleg.swing"; $s($4, $5, $iadd($g($4, $5), k));
}
for ($6 of $it(self.layers)) { fn = $6; for ($7 of $it($m.items(($T($8 = fn(self, t)) ? $8 : $D([]))))) { $9 = $un($7, 2); c = $9[0]; v = $9[1]; for ($10 of $it($m.items(_expand($D([[c, v]]))))) { $11 = $un($10, 2); cc = $11[0]; vv = $11[1]; $s(out, cc, $add($m.get(out, cc, 0.0), vv));
}
}
}
return out;
 }, ["t"]);
$C.prototype.world = $f(function (t) { const self = this; let T, _, dx, dy, eul, g, hx, hy, p, pv, x, y, yw, z, $1, $2, $3, $4, $5; p = self.sample(t);
eul = joint_eulers(p);
$1 = $g(p, "root.x"); $2 = $g(p, "root.y"); x = $1; y = $2;
pv = $m.get(p, "root.pivot", 0.0);
if ($T(pv)) { T = _euler($g(eul, "Torso"));
$3 = $un(_mv(T, [0, 0, self.pivot_z]), 3); hx = $3[0]; hy = $3[1]; _ = $3[2];
$4 = $mul((-hx), pv); $5 = $mul((-hy), pv); dx = $4; dy = $5;
yw = math.radians($g(p, "root.yaw"));
x = $iadd(x, $sub($mul(dx, math.cos(yw)), $mul(dy, math.sin(yw))));
y = $iadd(y, $add($mul(dx, math.sin(yw)), $mul(dy, math.cos(yw))));
}
z = $g(p, "root.z");
g = $b.max(0.0, $b.min(1.0, $g(p, "root.ground")));
if ((g > 0)) { z = $sub(z, $mul(g, lowest_point(eul)));
}
return $D([["loc", [x, y, z]], ["yaw", math.radians($g(p, "root.yaw"))], ["eul", eul], ["pose", p]]);
 }, ["t"]);
$C.prototype.bounds = $f(function (t, hair = 0.6) { const self = this; let c, head, hw, hx, hy, hz, lx, ly, lz, mn, mx, pts, s_, w, wp, yw, $1, $2, $3, $4, $5; w = self.world(t);
$1 = $un(body_points($g(w, "eul")), 2); pts = $1[0]; head = $1[1];
yw = $g(w, "yaw");
$2 = math.cos(yw); $3 = math.sin(yw); c = $2; s_ = $3;
$4 = $un($g(w, "loc"), 3); lx = $4[0]; ly = $4[1]; lz = $4[2];
wp = (($x) => { const $r = []; let px, py, pz, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 3); px = $2[0]; py = $2[1]; pz = $2[2]; $r.push([$sub($add(lx, $mul(px, c)), $mul(py, s_)), $add($add(ly, $mul(px, s_)), $mul(py, c)), $add(lz, pz)]); } return $r; })(pts);
$5 = $un(head, 3); hx = $5[0]; hy = $5[1]; hz = $5[2];
hw = [$sub($add(lx, $mul(hx, c)), $mul(hy, s_)), $add($add(ly, $mul(hx, s_)), $mul(hy, c)), $add(lz, hz)];
mn = $b.tuple((($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($b.min((($x) => { const $r = []; let q, $1; for ($1 of $it($x)) { q = $1; $r.push($g(q, i)); } return $r; })(wp))); } return $r; })($b.range(3)));
mx = $b.tuple((($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($b.max((($x) => { const $r = []; let q, $1; for ($1 of $it($x)) { q = $1; $r.push($g(q, i)); } return $r; })(wp))); } return $r; })($b.range(3)));
return $D([["min", mn], ["max", mx], ["head", hw], ["top", $b.max($g(mx, 2), $add(($g(hw, 2) + 0.6), hair))]]);
 }, ["t", "hair"]);
$C.prototype.event = $f(function (...$a) { const self = this; const $k = $kw($a); let [t, name, $v, data] = $bind($a, $k, ["t", "name"], 2, false);$m.update(data, $D([["t", t], ["name", name], ["actor", self.name]]));
$m.append($bound(self, "events"), data);
 }, ["t", "name"], true);
$C.prototype.face_at = $f(function (t) { const self = this; let cur, n, tt, $1, $2; cur = null;
for ($1 of $it(self.face_keys)) { $2 = $un($1, 2); tt = $2[0]; n = $2[1]; if (($cmp(tt, t) <= 0)) { cur = n;
}
}
return cur;
 }, ["t"]);
$C.prototype.visible_at = $f(function (t) { const self = this; let cur, tt, v, $1, $2; cur = true;
for ($1 of $it(self.visible)) { $2 = $un($1, 2); tt = $2[0]; v = $2[1]; if (($cmp(tt, t) <= 0)) { cur = v;
}
}
return cur;
 }, ["t"]);
$C.prototype.forward = $f(function (t = null, yaw = null) { const self = this; let y; y = math.radians(((yaw == null) ? self.value("root.yaw", t) : yaw));
return [(-math.sin(y)), math.cos(y)];
 }, ["t", "yaw"]);
Actor = $class($C); }
_rx = $f((a) => { let c, s, $1, $2; $1 = math.cos(a); $2 = math.sin(a); c = $1; s = $2;
return [[1, 0, 0], [0, c, (-s)], [0, s, c]];
 }, ["a"]);
_ry = $f((a) => { let c, s, $1, $2; $1 = math.cos(a); $2 = math.sin(a); c = $1; s = $2;
return [[c, 0, s], [0, 1, 0], [(-s), 0, c]];
 }, ["a"]);
_rz = $f((a) => { let c, s, $1, $2; $1 = math.cos(a); $2 = math.sin(a); c = $1; s = $2;
return [[c, (-s), 0], [s, c, 0], [0, 0, 1]];
 }, ["a"]);
_mm = $f((a, b) => { return $b.tuple((($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($b.tuple((($x) => { const $r = []; let j, $1; for ($1 of $it($x)) { j = $1; $r.push($b.sum((($x) => { const $r = []; let k, $1; for ($1 of $it($x)) { k = $1; $r.push($mul($g($g(a, i), k), $g($g(b, k), j))); } return $r; })($b.range(3)))); } return $r; })($b.range(3)))); } return $r; })($b.range(3)));
 }, ["a", "b"]);
_mv = $f((a, v) => { return $b.tuple((($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($b.sum((($x) => { const $r = []; let k, $1; for ($1 of $it($x)) { k = $1; $r.push($mul($g($g(a, i), k), $g(v, k))); } return $r; })($b.range(3)))); } return $r; })($b.range(3)));
 }, ["a", "v"]);
_euler = $f((e, order = "XYZ") => { if ((order === "XZY")) { return _mm(_ry($g(e, 1)), _mm(_rz($g(e, 2)), _rx($g(e, 0))));
}
return _mm(_rz($g(e, 2)), _mm(_ry($g(e, 1)), _rx($g(e, 0))));
 }, ["e", "order"]);
JOINT_ORDER = $D([["Torso", "XYZ"], ["Head", "XYZ"], ["Left Arm", "XZY"], ["Right Arm", "XZY"], ["Left Leg", "XZY"], ["Right Leg", "XZY"]]);
joint_matrix = $f((name, e) => { return _euler(e, $m.get(JOINT_ORDER, name, "XYZ"));
 }, ["name", "e"]);
$1 = null; $2 = null; $3 = null; euler_matrix = $1; mat_mul = $2; mat_vec = $3;
joint_eulers = $f((p) => { let r; r = math.radians;
return $D([["Torso", [r((-$g(p, "torso.pitch"))), r($g(p, "torso.roll")), r($g(p, "torso.twist"))]], ["Head", [r((-$g(p, "head.nod"))), r($g(p, "head.tilt")), r($g(p, "head.turn"))]], ["Left Arm", [r($g(p, "larm.swing")), r($g(p, "larm.raise")), r((-$g(p, "larm.twist")))]], ["Right Arm", [r($g(p, "rarm.swing")), r((-$g(p, "rarm.raise"))), r($g(p, "rarm.twist"))]], ["Left Leg", [r($g(p, "lleg.swing")), r($g(p, "lleg.raise")), r((-$g(p, "lleg.twist")))]], ["Right Leg", [r($g(p, "rleg.swing")), r((-$g(p, "rleg.raise"))), r($g(p, "rleg.twist"))]]]);
 }, ["p"]);
PARTS = $D([["Head", [[0, 0, 1.0], [0.6, 0.6, 0.6], [0, 0, 0.5]]], ["Left Arm", [[(-1.0), 0, 0.5], [0.5, 0.5, 1.0], [(-0.5), 0, (-0.5)]]], ["Right Arm", [[1.0, 0, 0.5], [0.5, 0.5, 1.0], [0.5, 0, (-0.5)]]], ["Left Leg", [[(-0.5), 0, (-1.0)], [0.5, 0.5, 1.0], [0, 0, (-1.0)]]], ["Right Leg", [[0.5, 0, (-1.0)], [0.5, 0.5, 1.0], [0, 0, (-1.0)]]]]);
TORSO_H = 3.0;
$4 = _euler; $5 = _mm; $6 = _mv; euler_matrix = $4; mat_mul = $5; mat_vec = $6;
body_points = $f((eul) => { let M, T, cen, half, head, name, piv, pts, pw, sx, sy, sz, v, $1, $2, $3, $4, $5, $6, $7, $8, $9; T = _euler($g(eul, "Torso"));
pts = [];
for ($1 of $it([(-1), 1])) { sx = $1; for ($2 of $it([(-0.5), 0.5])) { sy = $2; for ($3 of $it([(-1), 1])) { sz = $3; v = _mv(T, [sx, sy, sz]);
$m.append(pts, [$g(v, 0), $g(v, 1), $add($g(v, 2), TORSO_H)]);
}
}
}
head = null;
for ($4 of $it($m.items(PARTS))) { $5 = $un($4, 2); name = $5[0]; $6 = $un($5[1], 3); piv = $6[0]; half = $6[1]; cen = $6[2]; M = _mm(T, joint_matrix(name, $g(eul, name)));
pw = _mv(T, piv);
for ($7 of $it([(-1), 1])) { sx = $7; for ($8 of $it([(-1), 1])) { sy = $8; for ($9 of $it([(-1), 1])) { sz = $9; v = _mv(M, [$add($g(cen, 0), $mul(sx, $g(half, 0))), $add($g(cen, 1), $mul(sy, $g(half, 1))), $add($g(cen, 2), $mul(sz, $g(half, 2)))]);
$m.append(pts, [$add($g(v, 0), $g(pw, 0)), $add($g(v, 1), $g(pw, 1)), $add($add($g(v, 2), $g(pw, 2)), TORSO_H)]);
}
}
}
if ((name === "Head")) { v = _mv(M, cen);
head = [$add($g(v, 0), $g(pw, 0)), $add($g(v, 1), $g(pw, 1)), $add($add($g(v, 2), $g(pw, 2)), TORSO_H)];
}
}
return [pts, head];
 }, ["eul"]);
lowest_point = $f((eul) => { let M, T, cen, half, low, name, piv, pw, sx, sy, sz, v, z, $1, $2, $3, $4, $5, $6, $7, $8, $9; T = _euler($g(eul, "Torso"));
low = 1000000000.0;
for ($1 of $it([(-1), 1])) { sx = $1; for ($2 of $it([(-0.5), 0.5])) { sy = $2; for ($3 of $it([(-1), 1])) { sz = $3; z = $add($g(_mv(T, [sx, sy, sz]), 2), TORSO_H);
low = $b.min(low, z);
}
}
}
for ($4 of $it($m.items(PARTS))) { $5 = $un($4, 2); name = $5[0]; $6 = $un($5[1], 3); piv = $6[0]; half = $6[1]; cen = $6[2]; M = _mm(T, joint_matrix(name, $g(eul, name)));
pw = _mv(T, piv);
for ($7 of $it([(-1), 1])) { sx = $7; for ($8 of $it([(-1), 1])) { sy = $8; for ($9 of $it([(-1), 1])) { sz = $9; v = [$add($g(cen, 0), $mul(sx, $g(half, 0))), $add($g(cen, 1), $mul(sy, $g(half, 1))), $add($g(cen, 2), $mul(sz, $g(half, 2)))];
z = $add($add($g(_mv(M, v), 2), $g(pw, 2)), TORSO_H);
low = $b.min(low, z);
}
}
}
}
return low;
 }, ["eul"]);
{ class $C { constructor(...a) { this.__init__?.(...a); } }
$C.prototype.NAMES = ["tx", "ty", "tz", "dist", "az", "el", "roll", "fov", "sx", "sy"];
$C.prototype.__init__ = $f(function (...$a) { const self = this; const $k = $kw($a); let [$v, init] = $bind($a, $k, [], 0, false);let base; base = $D([["tx", 0], ["ty", 0], ["tz", 3], ["dist", 14], ["az", 0], ["el", 8], ["roll", 0], ["fov", 50], ["sx", 0], ["sy", 0]]);
$m.update(base, init);
self.ch = (($x) => { const $r = $D(); let n, $1; for ($1 of $it($x)) { n = $1; $r.set(n, Channel($g(base, n))); } return $r; })(self.NAMES);
self.layers = [];
self.follows = [];
 }, [], true);
$C.prototype.key = $f(function (...$a) { const self = this; const $k = $kw($a); let [t, ease, $v, vals] = $bind($a, $k, ["t", "ease"], 2, false); if (ease === undefined) ease = "smooth";let n, v, $1, $2; for ($1 of $it($m.items(vals))) { $2 = $un($1, 2); n = $2[0]; v = $2[1]; $g(self.ch, n).key(t, v, ease);
}
 }, ["t", "ease"], true);
$C.prototype.move = $f(function (...$a) { const self = this; const $k = $kw($a); let [t, dur, ease, $v, vals] = $bind($a, $k, ["t", "dur", "ease"], 3, false); if (ease === undefined) ease = "cam";let n, v, $1, $2, $3; for ($1 of $it(vals)) { n = $1; $g(self.ch, n).key(t, $g(self.ch, n).sample(t), "smooth");
}
for ($2 of $it($m.items(vals))) { $3 = $un($2, 2); n = $3[0]; v = $3[1]; $g(self.ch, n).key($add(t, dur), v, ease);
}
return $add(t, dur);
 }, ["t", "dur", "ease"], true);
$C.prototype.follow = $f(function (actor, lag = 0.0, weight = 1.0, start = 0.0, end = 1000000000.0, axes = "xy") { const self = this; $m.append(self.follows, $D([["actor", actor], ["lag", lag], ["weight", weight], ["start", start], ["end", end], ["axes", axes]]));
 }, ["actor", "lag", "weight", "start", "end", "axes"]);
$C.prototype.layer = $f(function (fn) { const self = this; $m.append(self.layers, fn);
return fn;
 }, ["fn"]);
$C.prototype.sample = $f(function (t) { const self = this; let a, az, d, el, f, fn, n, pos, tt, v, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17; v = (($x) => { const $r = $D(); let n, $1; for ($1 of $it($x)) { n = $1; $r.set(n, $g(self.ch, n).sample(t)); } return $r; })(self.NAMES);
for ($1 of $it(self.follows)) { f = $1; if ((($cmp($g(f, "start"), t) <= 0) && ($cmp(t, $g(f, "end")) <= 0))) { $2 = $g(f, "actor"); $3 = $sub(t, $g(f, "lag")); a = $2; tt = $3;
if ($in("x", $g(f, "axes"))) { $4 = v; $5 = "tx"; $s($4, $5, $iadd($g($4, $5), $mul($g(f, "weight"), a.value("root.x", tt))));
}
if ($in("y", $g(f, "axes"))) { $6 = v; $7 = "ty"; $s($6, $7, $iadd($g($6, $7), $mul($g(f, "weight"), a.value("root.y", tt))));
}
if ($in("z", $g(f, "axes"))) { $8 = v; $9 = "tz"; $s($8, $9, $iadd($g($8, $9), $mul($g(f, "weight"), a.value("root.z", tt))));
}
}
}
for ($10 of $it(self.layers)) { fn = $10; for ($11 of $it($m.items(($T($12 = fn(t)) ? $12 : $D([]))))) { $13 = $un($11, 2); n = $13[0]; d = $13[1]; $14 = v; $15 = n; $s($14, $15, $iadd($g($14, $15), d));
}
}
$16 = math.radians($g(v, "az")); $17 = math.radians($b.max((-85.0), $b.min(85.0, $g(v, "el")))); az = $16; el = $17;
pos = [$sub($g(v, "tx"), $mul($mul($g(v, "dist"), math.sin(az)), math.cos(el))), $add($g(v, "ty"), $mul($mul($g(v, "dist"), math.cos(az)), math.cos(el))), $add($g(v, "tz"), $mul($g(v, "dist"), math.sin(el)))];
if (($cmp($g(pos, 2), CAM_FLOOR) < 0)) { pos = [$g(pos, 0), $g(pos, 1), CAM_FLOOR];
}
return $D([["pos", pos], ["target", [$g(v, "tx"), $g(v, "ty"), $g(v, "tz")]], ["roll", $g(v, "roll")], ["fov", $g(v, "fov")], ["sx", $g(v, "sx")], ["sy", $g(v, "sy")]]);
 }, ["t"]);
Camera = $class($C); }
drift = $f((...$a) => { const $k = $kw($a); let [t0, t1, $v, rates] = $bind($a, $k, ["t0", "t1"], 2, false); if (t1 === undefined) t1 = 1000000000.0;let fn; fn = $f((t) => { let u; if (($cmp(t, t0) < 0)) { return $D([]);
}
u = $sub($b.min(t, t1), t0);
return (($x) => { const $r = $D(); let k, v, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); k = $2[0]; v = $2[1]; $r.set(k, $mul(v, u)); } return $r; })($m.items(rates));
 }, ["t"]);
return fn;
 }, ["t0", "t1"], true);
shake = $f((t0, dur = 0.3, amp = 0.25, freq = 22.0, roll = 1.5) => { let fn; fn = $f((t) => { let k, u; u = $sub(t, t0);
if (((u < 0) || ($cmp(u, dur) > 0))) { return $D([]);
}
k = Math.pow((1 - (u / dur)), 2);
return $D([["tx", $mul($mul(amp, k), math.sin(($mul($mul(u, freq), 6.28) + 1.3)))], ["tz", $mul($mul(amp, k), math.sin(($mul($mul(u, freq), 5.1) + 0.4)))], ["roll", $mul($mul(roll, k), math.sin($mul($mul(u, freq), 4.3)))]]);
 }, ["t"]);
return fn;
 }, ["t0", "dur", "amp", "freq", "roll"]);
{ class $C { constructor(...a) { this.__init__?.(...a); } }
$C.prototype.__init__ = $f(function (name = "scene", duration = 4.0, set_name = "baseplate") { const self = this; self.name = name;
self.duration = duration;
self.set = set_name;
self.look = null;
self.actors = [];
self.cam = Camera();
self.cuts = [];
self.captions = [];
self.effects = [];
self.props = [];
 }, ["name", "duration", "set_name"]);
$C.prototype.actor = $f(function (...$a) { const self = this; const $k = $kw($a); let [a, kw] = $bind($a, $k, [], 0, true);let act; act = $ck(Actor, null, [...$it(a)], [...$ent(kw)]);
$m.append(self.actors, act);
return act;
 }, [], true);
$C.prototype.camera_at = $f(function (t) { const self = this; let c, cam, tt, $1, $2; cam = self.cam;
for ($1 of $it(self.cuts)) { $2 = $un($1, 2); tt = $2[0]; c = $2[1]; if (($cmp(tt, (t + 1e-09)) <= 0)) { cam = c;
}
}
return cam;
 }, ["t"]);
$C.prototype.cut = $f(function (...$a) { const self = this; const $k = $kw($a); let [t, $v, init] = $bind($a, $k, ["t"], 1, false);let c; c = $ck(Camera, null, [], [...$ent(init)]);
$m.append(self.cuts, [t, c]);
$m.sort(self.cuts, $f((x) => { return $g(x, 0);
 }, ["x"]), false);
return c;
 }, ["t"], true);
$C.prototype.caption = $f(function (t0, t1, text, style = "title") { const self = this; $m.append(self.captions, [t0, t1, text, style]);
 }, ["t0", "t1", "text", "style"]);
$C.prototype.effect = $f(function (...$a) { const self = this; const $k = $kw($a); let [t, kind, $v, kw] = $bind($a, $k, ["t", "kind"], 2, false);$m.update(kw, $D([["t", t], ["kind", kind]]));
$m.append(self.effects, kw);
 }, ["t", "kind"], true);
$C.prototype.prepare = $f(function () { const self = this; let a, $1; for ($1 of $it(self.actors)) { a = $1; a.prepare((self.duration + 0.5));
}
 }, []);
$C.prototype.bake = $f(function (fps = 30) { const self = this; let a, dur, eul, extra, fr, frames, g, i, n, t, t0, val, w, x, y, z, $1, $2, $3, $4, $5, $6, $7; self.prepare();
n = $b.int($b.round($mul(self.duration, fps)));
frames = [];
for ($1 of $it($b.range(n))) { i = $1; t = (i / fps);
fr = $D([["t", $b.round(t, 5)], ["actors", $D([])], ["cam", self.camera_at(t).sample(t)], ["cut", $b.sum((($x) => { const $r = []; let _c, tt, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); tt = $2[0]; _c = $2[1]; if (!($cmp(tt, (t + 1e-09)) <= 0)) continue; $r.push(1); } return $r; })(self.cuts))]]);
for ($2 of $it(self.actors)) { a = $2; w = a.world(t);
$3 = $un($g(w, "loc"), 3); x = $3[0]; y = $3[1]; z = $3[2];
eul = $g(w, "eul");
$s($g(fr, "actors"), a.name, $D([["loc", [x, y, z]], ["yaw", $g(w, "yaw")], ["joints", (($x) => { const $r = $D(); let k, v, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); k = $2[0]; v = $2[1]; $r.set(k, (($x) => { const $r = []; let x, $1; for ($1 of $it($x)) { x = $1; $r.push($b.round(x, 5)); } return $r; })(v)); } return $r; })($m.items(eul))], ["face", a.face_at(t)], ["vis", a.visible_at(t)]]));
if (!($T($b.getattr(a, "sink_start", 0.0)) || $T($b.getattr(a, "sink_keys", null)))) { $s($g($g(fr, "actors"), a.name), "sinks", false);
}
if ($T($b.getattr(a, "girth_keys", null))) { g = 0.0;
for ($4 of $it($b.sorted(a.girth_keys))) { $5 = $un($4, 3); t0 = $5[0]; val = $5[1]; dur = $5[2]; if (($cmp(t, $add(t0, dur)) >= 0)) { g = val;
} else { if (($cmp(t, t0) > 0)) { g = (g + ($mul($sub(val, g), $sub(t, t0)) / dur));
break;
} else { break;
}
}
}
$s($g($g(fr, "actors"), a.name), "girth", $b.round(g, 4));
}
if ($T($b.getattr(a, "bug_keys", null))) { g = 0.0;
for ($6 of $it($b.sorted(a.bug_keys))) { $7 = $un($6, 3); t0 = $7[0]; val = $7[1]; dur = $7[2]; if (($cmp(t, $add(t0, dur)) >= 0)) { g = val;
} else { if (($cmp(t, t0) > 0)) { g = (g + ($mul($sub(val, g), $sub(t, t0)) / dur));
break;
} else { break;
}
}
}
$s($g($g(fr, "actors"), a.name), "bug", $b.round(g, 4));
}
}
$m.append(frames, fr);
}
_hide_blocking_extras(self, frames);
extra = ($T(self.look) ? $D([["look", self.look]]) : $D([]));
return $D([["name", self.name], ["fps", fps], ["set", self.set], ["frames", frames], ...$ent(extra), ["joint_order", JOINT_ORDER], ["actors", (($x) => { const $r = $D(); let a, $1; for ($1 of $it($x)) { a = $1; $r.set(a.name, a.avatar); } return $r; })(self.actors)], ["captions", self.captions], ["effects", self.effects], ["props", self.props], ["events", self.events()], ["held", (($x) => { const $r = $D(); let a, $1; for ($1 of $it($x)) { a = $1; if (!$T($b.getattr(a, "held", null))) continue; $r.set(a.name, a.held); } return $r; })(self.actors)]]);
 }, ["fps"]);
$C.prototype.collisions = $f(function (fps = 12, shrink = 0.35, min_overlap = 0.25, skip_extras = true) { const self = this; let a, acts, bb, boxes, ha, hb, i, j, k, la, lb, n, na, nb, ov, t, worst, $1, $2, $3, $4, $5, $6, $7; self.prepare();
acts = (($x) => { const $r = []; let a, $1; for ($1 of $it($x)) { a = $1; if (!!($T(skip_extras) && $T($b.getattr(a, "extra", false)))) continue; $r.push(a); } return $r; })(self.actors);
worst = $D([]);
n = $b.int($b.round($mul(self.duration, fps)));
for ($1 of $it($b.range(n))) { i = $1; t = (i / fps);
boxes = [];
for ($2 of $it(acts)) { a = $2; if (!$T(a.visible_at(t))) { continue;
}
bb = ($3 = a, $ck($3.bounds, $3, [t], [["hair", 0.0]]));
$m.append(boxes, [a.name, (($x) => { const $r = []; let v, $1; for ($1 of $it($x)) { v = $1; $r.push($add(v, shrink)); } return $r; })($g(bb, "min")), (($x) => { const $r = []; let v, $1; for ($1 of $it($x)) { v = $1; $r.push($sub(v, shrink)); } return $r; })($g(bb, "max"))]);
}
for ($4 of $it($b.range($b.len(boxes)))) { j = $4; for ($5 of $it($b.range((j + 1), $b.len(boxes)))) { k = $5; $6 = $un($g(boxes, j), 3); na = $6[0]; la = $6[1]; ha = $6[2];
$7 = $un($g(boxes, k), 3); nb = $7[0]; lb = $7[1]; hb = $7[2];
ov = $b.min((($x) => { const $r = []; let q, $1; for ($1 of $it($x)) { q = $1; $r.push($sub($b.min($g(ha, q), $g(hb, q)), $b.max($g(la, q), $g(lb, q)))); } return $r; })($b.range(3)));
if ($T($b.any((($x) => { const $r = []; let c0, c1, pair, $1, $2, $3; for ($1 of $it($x)) { $2 = $un($1, 3); pair = $2[0]; c0 = $2[1]; c1 = $2[2]; $r.push(($T($3 = (($cmp(c0, t) <= 0) && ($cmp(t, c1) <= 0))) ? $eq($b.set([na, nb]), $b.set(pair)) : $3)); } return $r; })($b.getattr(self, "contacts", []))))) { continue;
}
if ((($cmp(ov, min_overlap) > 0) && ($cmp(ov, $g($m.get(worst, [na, nb], [0, 0]), 1)) > 0))) { $s(worst, [na, nb], [t, ov]);
}
}
}
}
return (($x) => { const $r = []; let a, b, ov, t, $1, $2, $3, $4; for ($1 of $it($x)) { $2 = $un($1, 2); $3 = $un($2[0], 2); a = $3[0]; b = $3[1]; $4 = $un($2[1], 2); t = $4[0]; ov = $4[1]; $r.push([$b.round(t, 2), a, b, $b.round(ov, 2)]); } return $r; })($ck($b.sorted, null, [$m.items(worst)], [["key", $f((x) => { return $g($g(x, 1), 0);
 }, ["x"])]]));
 }, ["fps", "shrink", "min_overlap", "skip_extras"]);
$C.prototype.events = $f(function (name = null) { const self = this; let ev; ev = (($x) => { const $r = []; let a, e, $1, $2; for ($1 of $it($x)) { a = $1;for ($2 of $it($bound(a, "events"))) { e = $2; if (!((name == null) || $eq($g(e, "name"), name))) continue; $r.push(e); } } return $r; })(self.actors);
return $ck($b.sorted, null, [ev], [["key", $f((e) => { return $g(e, "t");
 }, ["e"])]]);
 }, ["name"]);
$C.prototype.channels = $f(function (actor, fps = 30, names = null) { const self = this; let n, $1; n = $b.int($b.round($mul(self.duration, fps)));
if (!$T(actor._sim)) { self.prepare();
}
names = ($T($1 = names) ? $1 : ALL);
return (($x) => { const $r = $D(); let c, $1; for ($1 of $it($x)) { c = $1; $r.set(c, (($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($g(actor.sample((i / fps)), c)); } return $r; })($b.range(n))); } return $r; })(names);
 }, ["actor", "fps", "names"]);
Scene = $class($C); }
_hide_blocking_extras = $f((scene, frames, near = 5.5, far = 10.0) => { let blocked, c, cam, cone, cosang, d, dp, dt, extras, fr, half_h, half_v, name, p, st, tg, x, y, z, $1, $2, $3, $4, $5, $6, $7; extras = (($x) => { const $r = []; let a, $1; for ($1 of $it($x)) { a = $1; if (!$T($b.getattr(a, "extra", false))) continue; $r.push(a.name); } return $r; })(scene.actors);
if (!$T(extras)) { return null;
}
blocked = $b.set();
for ($1 of $it(frames)) { fr = $1; cam = $g(fr, "cam");
$2 = $g(cam, "pos"); $3 = $m.get(cam, "target"); c = $2; tg = $3;
if ((tg == null)) { continue;
}
d = (($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($sub($g(tg, i), $g(c, i))); } return $r; })($b.range(3));
dt = $b.max(1e-06, Math.pow($b.sum((($x) => { const $r = []; let v, $1; for ($1 of $it($x)) { v = $1; $r.push($mul(v, v)); } return $r; })(d)), 0.5));
half_v = (math.radians($m.get(cam, "fov", 50.0)) / 2);
half_h = math.atan(((math.tan(half_v) * 9.0) / 16.0));
cone = math.cos(($b.max(half_v, half_h) + math.radians(6)));
for ($4 of $it(extras)) { name = $4; st = $g($g(fr, "actors"), name);
if (!$T($g(st, "vis"))) { continue;
}
$5 = $un($g(st, "loc"), 3); x = $5[0]; y = $5[1]; z = $5[2];
p = [$sub(x, $g(c, 0)), $sub(y, $g(c, 1)), $sub((z + 1.5), $g(c, 2))];
dp = $b.max(1e-06, Math.pow($b.sum((($x) => { const $r = []; let v, $1; for ($1 of $it($x)) { v = $1; $r.push($mul(v, v)); } return $r; })(p)), 0.5));
cosang = ($b.sum((($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($mul($g(p, i), $g(d, i))); } return $r; })($b.range(3))) / $mul(dp, dt));
if ((($cmp(dp, near) < 0) || (($cmp(cosang, cone) > 0) && ($cmp(dp, $b.min(far, $mul(0.75, dt))) < 0)))) { $m.add(blocked, [$m.get(fr, "cut", 0), name]);
}
}
}
for ($6 of $it(frames)) { fr = $6; for ($7 of $it(extras)) { name = $7; if ($in([$m.get(fr, "cut", 0), name], blocked)) { $s($g($g(fr, "actors"), name), "vis", false);
}
}
}
 }, ["scene", "frames", "near", "far"]);
save = $f((data, path) => { let f, $1; ($1 = os, $ck($1.makedirs, $1, [os.path.dirname(path)], [["exist_ok", true]]));
f = $b.open(path, "w"); json.dump(data, f);
 }, ["data", "path"]);
});
$modulo("basic", ($M) => { let F, STYLE, _env, anim, face_dir, fall, get_up, idle, jump, land, math, os, sit, stand_up, stop_settle, sys, trapezoid, walk, wave;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get F() { return F; }, set F(v) { F = v; }, get STYLE() { return STYLE; }, set STYLE(v) { STYLE = v; }, get _env() { return _env; }, set _env(v) { _env = v; }, get anim() { return anim; }, set anim(v) { anim = v; }, get face_dir() { return face_dir; }, set face_dir(v) { face_dir = v; }, get fall() { return fall; }, set fall(v) { fall = v; }, get get_up() { return get_up; }, set get_up(v) { get_up = v; }, get idle() { return idle; }, set idle(v) { idle = v; }, get jump() { return jump; }, set jump(v) { jump = v; }, get land() { return land; }, set land(v) { land = v; }, get math() { return math; }, set math(v) { math = v; }, get os() { return os; }, set os(v) { os = v; }, get sit() { return sit; }, set sit(v) { sit = v; }, get stand_up() { return stand_up; }, set stand_up(v) { stand_up = v; }, get stop_settle() { return stop_settle; }, set stop_settle(v) { stop_settle = v; }, get sys() { return sys; }, set sys(v) { sys = v; }, get trapezoid() { return trapezoid; }, set trapezoid(v) { trapezoid = v; }, get walk() { return walk; }, set walk(v) { walk = v; }, get wave() { return wave; }, set wave(v) { wave = v; }, }));
math = $imp("math");
os = $imp("os");
sys = $imp("sys");
anim = $imp("anim");
F = (1 / 30.0);
STYLE = $D([["walk_speed", 7.0], ["walk_period", 0.53], ["walk_leg", 34.0], ["walk_arm", 38.0], ["walk_bob", 0.28], ["walk_lean", 7.0], ["walk_twist", 6.0], ["walk_ramp", 0.18], ["walk_head_lag", $mul(2, F)], ["stop_lean", 12.0], ["stop_time", $mul(10, F)], ["turn_time", $mul(6, F)], ["jump_crouch", $mul(7, F)], ["jump_sink", 0.55], ["jump_air", 0.62], ["jump_height", 4.5], ["land_time", $mul(12, F)], ["land_sink", 0.6], ["fall_time", $mul(9, F)], ["fall_settle", $mul(14, F)], ["sit_time", $mul(9, F)], ["idle_period", 1.6], ["idle_bob", 0.06], ["idle_arm", 3.0]]);
_env = $f((t, t0, t1, ramp) => { let a, b, s; if ((($cmp(t, t0) < 0) || ($cmp(t, t1) > 0))) { return 0.0;
}
a = ((ramp > 0) ? $b.min(1.0, ($sub(t, t0) / ramp)) : 1.0);
b = ((ramp > 0) ? $b.min(1.0, ($sub(t1, t) / ramp)) : 1.0);
s = $b.min(a, b);
return (0.5 - (0.5 * math.cos($mul(math.pi, s))));
 }, ["t", "t0", "t1", "ramp"]);
trapezoid = $f((ramp_frac) => { let f, r, vmax; r = $b.max(0.001, $b.min(0.49, ramp_frac));
vmax = (1.0 / (1.0 - r));
f = $f((u) => { let w; if (($cmp(u, r) < 0)) { return $mul(vmax, ($mul(u, u) / $mul(2, r)));
}
if (($cmp(u, (1 - r)) > 0)) { w = (1 - u);
return (1 - $mul(vmax, ($mul(w, w) / $mul(2, r))));
}
return $mul(vmax, ((r / 2) + $sub(u, r)));
 }, ["u"]);
return f;
 }, ["ramp_frac"]);
idle = $f((a, t0, t1 = 1000000000.0, amount = 1.0) => { let S, _idle; S = STYLE;
_idle = a.layer($f((actor, t) => { let ph, w; w = $mul(_env(t, t0, t1, 0.25), amount);
if ((w <= 0)) { return $D([]);
}
ph = ($mul($mul(2, math.pi), $sub(t, t0)) / $g(S, "idle_period"));
return $D([["root.z", $mul($mul((-$g(S, "idle_bob")), w), (0.5 - (0.5 * math.cos(ph))))], ["torso.pitch", $mul($mul(1.2, w), math.sin(ph))], ["head.nod", $mul($mul((-1.5), w), math.sin((ph - 0.6)))], ["arms.raise", $mul($mul($g(S, "idle_arm"), w), (0.5 - (0.5 * math.cos((ph - 0.4)))))], ["arms.swing", $mul($mul(1.5, w), math.sin((ph - 0.8)))]]);
 }, ["actor", "t"]));
return t1;
 }, ["a", "t0", "t1", "amount"]);
face_dir = $f((a, t, x, y) => { let ax, ay, cur, d, yaw, $1, $2, $3, $4, $5; $1 = a.value("root.x", t); $2 = a.value("root.y", t); ax = $1; ay = $2;
yaw = math.degrees(math.atan2((-$sub(x, ax)), $sub(y, ay)));
cur = a.value("root.yaw", t);
while (($sub(yaw, cur) > 180)) { yaw = (yaw - 360);
}
while (($sub(yaw, cur) < (-180))) { yaw = (yaw + 360);
}
if (($b.abs($sub(yaw, cur)) < 2)) { return t;
}
d = $mul($g(STYLE, "turn_time"), (0.6 + ((0.4 * $b.abs($sub(yaw, cur))) / 90)));
($3 = a, $ck($3.move, $3, [t, d, $D([["root.yaw", yaw]])], [["ease", "pop"]]));
($4 = a, $ck($4.move, $4, [t, $mul(d, 0.6), $D([["head.turn", $b.max((-35), $b.min(35, $mul($sub(yaw, cur), 0.3)))]])], [["ease", "pop"]]));
($5 = a, $ck($5.move, $5, [$add(t, $mul(d, 0.6)), $mul(d, 0.8), $D([["head.turn", 0]])], [["ease", "pop"]]));
return $add(t, d);
 }, ["a", "t", "x", "y"]);
walk = $f((a, t0, x, y, speed = null, turn = true, stop = true) => { let S, _walk, ax, ay, dist, dur, period, ramp, t1, $1, $2, $3; S = STYLE;
speed = ($T($1 = speed) ? $1 : $g(S, "walk_speed"));
if ($T(turn)) { t0 = $sub(face_dir(a, t0, x, y), $mul(2, F));
}
$2 = a.value("root.x", t0); $3 = a.value("root.y", t0); ax = $2; ay = $3;
dist = math.hypot($sub(x, ax), $sub(y, ay));
if ((dist < 0.05)) { return t0;
}
ramp = $g(S, "walk_ramp");
dur = ((dist / speed) + ramp);
t1 = $add(t0, dur);
a.hold(t0, ["root.x", "root.y"]);
$g(a.ch, "root.x").key(t1, x, trapezoid((ramp / dur)));
$g(a.ch, "root.y").key(t1, y, trapezoid((ramp / dur)));
period = $g(S, "walk_period");
_walk = a.layer($f((actor, t) => { let hl, ph, s, sh, w; w = _env(t, t0, t1, ramp);
if ((w <= 0)) { return $D([]);
}
ph = ($mul($mul(2, math.pi), $sub(t, t0)) / period);
s = math.sin(ph);
hl = $g(S, "walk_head_lag");
sh = math.sin(($mul($mul(2, math.pi), $sub($sub(t, hl), t0)) / period));
return $D([["lleg.swing", $mul($mul($g(S, "walk_leg"), w), s)], ["rleg.swing", $mul($mul((-$g(S, "walk_leg")), w), s)], ["larm.swing", $mul($mul((-$g(S, "walk_arm")), w), math.sin((ph - 0.35)))], ["rarm.swing", $mul($mul($g(S, "walk_arm"), w), math.sin((ph - 0.35)))], ["arms.raise", $mul(6, w)], ["root.z", $mul($mul($mul((-$g(S, "walk_bob")), w), s), s)], ["torso.pitch", $mul($g(S, "walk_lean"), w)], ["torso.twist", $mul($mul($g(S, "walk_twist"), w), s)], ["head.nod", $sub($mul($mul($mul(2.5, w), sh), sh), $mul($mul($g(S, "walk_lean"), 0.5), w))], ["head.turn", $mul($mul(((-$g(S, "walk_twist")) * 0.7), w), sh)]]);
 }, ["actor", "t"]));
if ($T(stop)) { return stop_settle(a, $sub(t1, $mul(ramp, 0.5)));
}
return t1;
 }, ["a", "t0", "x", "y", "speed", "turn", "stop"]);
stop_settle = $f((a, t) => { let S, d, $1, $2; S = STYLE;
d = $g(S, "stop_time");
($1 = a, $ck($1.move, $1, [t, $mul(d, 0.45), $D([["torso.pitch", $g(S, "stop_lean")], ["head.nod", ((-$g(S, "stop_lean")) * 0.6)], ["arms.swing", $mul($g(S, "stop_lean"), 2.0)]])], [["ease", "out"]]));
($2 = a, $ck($2.move, $2, [$add(t, $mul(d, 0.45)), $mul(d, 1.6), $D([["torso.pitch", 0], ["head.nod", 0], ["arms.swing", 0]])], [["ease", "wobble"]]));
return $add(t, $mul(d, 2.05));
 }, ["a", "t"]);
jump = $f((a, t0, dx = 0.0, dy = 0.0, height = null, dust = null) => { let S, air, h, tc, tl, $1, $2, $3, $4; S = STYLE;
h = ($T($1 = height) ? $1 : $g(S, "jump_height"));
tc = $add(t0, $g(S, "jump_crouch"));
($2 = a, $ck($2.move, $2, [t0, $g(S, "jump_crouch"), $D([["root.z", (-$g(S, "jump_sink"))], ["torso.pitch", 14], ["head.nod", (-6)], ["arms.swing", (-40)], ["arms.raise", 10], ["lleg.swing", 18], ["rleg.swing", (-10)]])], [["ease", "heavy"]]));
air = $mul($g(S, "jump_air"), math.sqrt((h / 4.5)));
tl = $add(tc, air);
$g(a.ch, "root.z").key($add(tc, $mul(air, 0.5)), h, "out");
$g(a.ch, "root.z").key(tl, 0.0, "in");
if (($T(dx) || $T(dy))) { a.hold(tc, ["root.x", "root.y"]);
$g(a.ch, "root.x").key(tl, $add(a.value("root.x", tc), dx), "linear");
$g(a.ch, "root.y").key(tl, $add(a.value("root.y", tc), dy), "linear");
}
($3 = a, $ck($3.move, $3, [tc, $mul(air, 0.35), $D([["torso.pitch", (-8)], ["head.nod", 6], ["arms.swing", 20], ["arms.raise", 70], ["lleg.swing", (-12)], ["rleg.swing", 22]])], [["ease", "snap"]]));
($4 = a, $ck($4.move, $4, [$add(tc, $mul(air, 0.55)), $mul(air, 0.45), $D([["torso.pitch", 6], ["arms.raise", 35], ["arms.swing", 10], ["lleg.swing", 16], ["rleg.swing", (-6)]])], [["ease", "soft"]]));
return $ck(land, null, [a, tl], [["dust", dust]]);
 }, ["a", "t0", "dx", "dy", "height", "dust"]);
land = $f((a, t, dust = null) => { let S, d, $1, $2, $3; S = STYLE;
d = $g(S, "land_time");
($1 = a, $ck($1.move, $1, [t, $mul(d, 0.25), $D([["root.z", (-$g(S, "land_sink"))], ["torso.pitch", 16], ["head.nod", 10], ["arms.raise", 55], ["arms.swing", (-10)], ["legs.swing", 0]])], [["ease", "out"]]));
($2 = a, $ck($2.move, $2, [$add(t, $mul(d, 0.25)), $mul(d, 1.4), $D([["root.z", 0.0], ["torso.pitch", 0], ["head.nod", 0], ["arms.raise", 0], ["arms.swing", 0]])], [["ease", "wobble"]]));
if ((dust != null)) { ($3 = dust, $ck($3.effect, $3, [t, "dust"], [["pos", [a.value("root.x", t), a.value("root.y", t), 0.0]]]));
}
return $add(t, $mul(d, 1.65));
 }, ["a", "t", "dust"]);
fall = $f((a, t0, direction = 1, scene = null) => { let S, ft, fx, fy, t1, ti, $1, $2, $3, $4, $5; S = STYLE;
ft = $g(S, "fall_time");
($1 = a, $ck($1.move, $1, [t0, $mul(4, F), $D([["torso.pitch", $mul((-10), direction)], ["arms.raise", 40], ["arms.swing", $mul(30, direction)], ["head.nod", $mul((-12), direction)]])], [["ease", "out"]]));
t1 = $add(t0, $mul(4, F));
($2 = a, $ck($2.move, $2, [t1, ft, $D([["torso.pitch", $mul(92, direction)], ["head.nod", $mul((-20), direction)], ["arms.swing", $mul(150, direction)], ["arms.raise", 25], ["lleg.swing", (-8)], ["rleg.swing", 6]])], [["ease", "in"]]));
ti = $add(t1, ft);
($3 = a, $ck($3.move, $3, [ti, $g(S, "fall_settle"), $D([["torso.pitch", $mul(90, direction)], ["head.nod", 0], ["arms.swing", $mul(170, direction)]])], [["ease", "wobble"]]));
$g(a.ch, "root.z").key(ti, 0.0, "in");
$g(a.ch, "root.z").key($add(ti, $mul(4, F)), 0.45, "out");
$g(a.ch, "root.z").key($add(ti, $mul(8, F)), 0.0, "in");
$g(a.ch, "root.z").key($add(ti, $mul(11, F)), 0.12, "out");
$g(a.ch, "root.z").key($add(ti, $mul(14, F)), 0.0, "in");
if ((scene != null)) { $4 = $un(a.forward(ti), 2); fx = $4[0]; fy = $4[1];
($5 = scene, $ck($5.effect, $5, [ti, "dust"], [["pos", [$add(a.value("root.x", ti), $mul($mul(fx, 2.5), direction)), $add(a.value("root.y", ti), $mul($mul(fy, 2.5), direction)), 0.0]], ["spread", 2.6]]));
}
return $add(ti, $g(S, "fall_settle"));
 }, ["a", "t0", "direction", "scene"]);
get_up = $f((a, t0) => { let $1, $2; ($1 = a, $ck($1.move, $1, [t0, $mul(8, F), $D([["torso.pitch", 45], ["arms.swing", 60], ["arms.raise", 10], ["head.nod", (-10)]])], [["ease", "heavy"]]));
($2 = a, $ck($2.move, $2, [$add(t0, $mul(8, F)), $mul(12, F), $D([["torso.pitch", 0], ["arms.swing", 0], ["arms.raise", 0], ["head.nod", 0], ["legs.swing", 0]])], [["ease", "pop"]]));
return $add(t0, $mul(20, F));
 }, ["a", "t0"]);
sit = $f((a, t0) => { let S, d, $1, $2, $3; S = STYLE;
d = $g(S, "sit_time");
($1 = a, $ck($1.move, $1, [t0, $mul(3, F), $D([["root.z", 0.25], ["torso.pitch", (-6)], ["arms.raise", 20]])], [["ease", "out"]]));
($2 = a, $ck($2.move, $2, [$add(t0, $mul(3, F)), d, $D([["root.z", 0.0], ["legs.swing", 90], ["torso.pitch", 0], ["arms.swing", 25], ["arms.raise", 8], ["head.nod", 6]])], [["ease", "pop"]]));
($3 = a, $ck($3.move, $3, [$add($add(t0, $mul(3, F)), d), $mul(10, F), $D([["head.nod", 0], ["arms.swing", 18]])], [["ease", "wobble"]]));
return $add($add($add(t0, $mul(3, F)), d), $mul(10, F));
 }, ["a", "t0"]);
stand_up = $f((a, t0) => { let $1, $2; ($1 = a, $ck($1.move, $1, [t0, $mul(4, F), $D([["torso.pitch", 20], ["arms.swing", 40]])], [["ease", "heavy"]]));
($2 = a, $ck($2.move, $2, [$add(t0, $mul(4, F)), $mul(10, F), $D([["legs.swing", 0], ["torso.pitch", 0], ["arms.swing", 0], ["arms.raise", 0], ["head.nod", 0]])], [["ease", "pop"]]));
return $add(t0, $mul(14, F));
 }, ["a", "t0"]);
wave = $f((a, t0, reps = 2, arm = "rarm") => { let i, t, $1, $2, $3, $4, $5; ($1 = a, $ck($1.move, $1, [t0, $mul(6, F), $D([[$add(arm, ".raise"), 160], [$add(arm, ".swing"), 10], ["head.tilt", 8]])], [["ease", "snap"]]));
t = $add(t0, $mul(6, F));
for ($2 of $it($b.range(reps))) { i = $2; ($3 = a, $ck($3.move, $3, [t, $mul(5, F), $D([[$add(arm, ".raise"), 135]])], [["ease", "pop"]]));
($4 = a, $ck($4.move, $4, [$add(t, $mul(5, F)), $mul(5, F), $D([[$add(arm, ".raise"), 165]])], [["ease", "pop"]]));
t = $iadd(t, $mul(10, F));
}
($5 = a, $ck($5.move, $5, [t, $mul(9, F), $D([[$add(arm, ".raise"), 0], [$add(arm, ".swing"), 0], ["head.tilt", 0]])], [["ease", "pop"]]));
return $add(t, $mul(9, F));
 }, ["a", "t0", "reps", "arm"]);
});
$modulo("walk", ($M) => { let F, LEG, P, _asind, _feet, _heading, _leg_comp, _near, _plant, _profile, _sat, _swing_ease, _t_at, _yaw_lag_layer, anim, face, math, os, release, stop, sys, turn, walk;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get F() { return F; }, set F(v) { F = v; }, get LEG() { return LEG; }, set LEG(v) { LEG = v; }, get P() { return P; }, set P(v) { P = v; }, get _asind() { return _asind; }, set _asind(v) { _asind = v; }, get _feet() { return _feet; }, set _feet(v) { _feet = v; }, get _heading() { return _heading; }, set _heading(v) { _heading = v; }, get _leg_comp() { return _leg_comp; }, set _leg_comp(v) { _leg_comp = v; }, get _near() { return _near; }, set _near(v) { _near = v; }, get _plant() { return _plant; }, set _plant(v) { _plant = v; }, get _profile() { return _profile; }, set _profile(v) { _profile = v; }, get _sat() { return _sat; }, set _sat(v) { _sat = v; }, get _swing_ease() { return _swing_ease; }, set _swing_ease(v) { _swing_ease = v; }, get _t_at() { return _t_at; }, set _t_at(v) { _t_at = v; }, get _yaw_lag_layer() { return _yaw_lag_layer; }, set _yaw_lag_layer(v) { _yaw_lag_layer = v; }, get anim() { return anim; }, set anim(v) { anim = v; }, get face() { return face; }, set face(v) { face = v; }, get math() { return math; }, set math(v) { math = v; }, get os() { return os; }, set os(v) { os = v; }, get release() { return release; }, set release(v) { release = v; }, get stop() { return stop; }, set stop(v) { stop = v; }, get sys() { return sys; }, set sys(v) { sys = v; }, get turn() { return turn; }, set turn(v) { turn = v; }, get walk() { return walk; }, set walk(v) { walk = v; }, }));
math = $imp("math");
os = $imp("os");
sys = $imp("sys");
anim = $imp("anim");
F = (1 / 30.0);
LEG = 2.0;
P = $D([["grid_fps", 24], ["toe_off", 0.15], ["turn_time_180", $mul(2.0, F)], ["whip_time", $mul(1.0, F)], ["turn_spring", [$mul(4.0, F), 0.62]], ["turn_body_lag", $mul(0.7, F)], ["turn_head_lag", $mul(0.8, F)], ["turn_twist_max", 40.0], ["turn_dip", 0.03], ["turn_dip_time", $mul(1.5, F)], ["turn_kick", 28.0], ["turn_roll", 7.0], ["turn_crouch", 8.0], ["turn_crouch_head", 10.0], ["turn_arm_out", 16.0], ["turn_arm_in", (-4.0)], ["turn_tilt", 12.0], ["walk_turn_rise", 0.1], ["walk_turn_overlap", $mul(1.0, F)], ["stop_extra", 9.0], ["stop_in", $mul(2.0, F)], ["stop_lead", $mul(2.0, F)], ["stop_out", $mul(2.0, F)], ["stop_arms", 22.0], ["stop_head", 12.0], ["stop_dip", 0.04], ["plant_fade", $mul(2.0, F)], ["gaits", $D([["walk", $D([["step", $mul(5, F)], ["amp", 30.0], ["lean", 7.0], ["bob", 0.035], ["bob_delay", 0.0], ["pitch_bob", 1.5], ["arm", 30.0], ["arm_fwd", 0.0], ["arm_raise", 4.0], ["arm_lag", $mul(1.0, F)], ["head_nod", (-3.0)], ["head_bob", 3.0], ["roll", (-3.0)], ["swing_raise", 0.0], ["accel", $mul(3, F)], ["decel", $mul(5, F)], ["stop_extra", 9.0]])], ["carry", $D([["step", $mul(5, F)], ["amp", 25.0], ["lean", 6.0], ["bob", 0.035], ["bob_delay", 0.0], ["pitch_bob", 1.0], ["arm", 0.0], ["carry_swing", 82.0], ["carry_raise", (-6.0)], ["load_bob", 6.0], ["head_nod", (-4.0)], ["head_bob", 2.5], ["roll", (-3.0)], ["swing_raise", 3.0], ["accel", $mul(3, F)], ["decel", $mul(5, F)], ["stop_extra", 6.0]])], ["stagger", $D([["step", $mul(5, F)], ["amp", 30.0], ["lean", 11.0], ["bob", 0.12], ["bob_delay", 0.0], ["pitch_bob", 2.0], ["arm", 0.0], ["face_swing", 128.0], ["face_raise", (-25.0)], ["head_nod", 25.0], ["head_bob", 5.0], ["roll", (-6.0)], ["limp", 0.45], ["swing_raise", 3.0], ["accel", $mul(4, F)], ["decel", $mul(6, F)], ["stop_extra", 5.0]])], ["scurry", $D([["step", $mul(2.5, F)], ["amp", 18.0], ["lean", 10.0], ["bob", 0.04], ["bob_delay", 0.0], ["pitch_bob", 1.0], ["arm", 22.0], ["arm_fwd", 22.0], ["arm_raise", 10.0], ["arm_lag", $mul(0.5, F)], ["head_nod", (-4.0)], ["head_bob", 2.0], ["roll", (-2.0)], ["swing_raise", 0.0], ["accel", $mul(2, F)], ["decel", $mul(4, F)], ["stop_extra", 10.0]])], ["run", $D([["step", $mul(3.75, F)], ["amp", 42.0], ["lean", 20.0], ["bob", 0.14], ["bob_delay", $mul(1.2, F)], ["pitch_bob", 3.0], ["arm", 45.0], ["arm_fwd", 15.0], ["arm_raise", 8.0], ["arm_lag", $mul(0.5, F)], ["head_nod", (-10.0)], ["head_bob", 4.0], ["roll", (-3.0)], ["swing_raise", 0.0], ["accel", $mul(4, F)], ["decel", $mul(6, F)], ["stop_extra", 14.0]])]])]]);
_heading = $f((ax, ay, x, y) => { return math.degrees(math.atan2((-$sub(x, ax)), $sub(y, ay)));
 }, ["ax", "ay", "x", "y"]);
_near = $f((yaw, cur) => { while (($sub(yaw, cur) > 180)) { yaw = (yaw - 360);
}
while (($sub(yaw, cur) < (-180))) { yaw = (yaw + 360);
}
return yaw;
 }, ["yaw", "cur"]);
_sat = $f((v, m) => { return $mul(m, math.tanh((v / m)));
 }, ["v", "m"]);
_asind = $f((v) => { return math.degrees(math.asin($b.max((-1.0), $b.min(1.0, v))));
 }, ["v"]);
_leg_comp = $f((pitch, roll, hip_back = null) => { let ex, sw; if ((hip_back == null)) { hip_back = math.sin(math.radians(pitch));
}
sw = $add(_asind((hip_back / LEG)), pitch);
ex = _asind((math.sin(math.radians(roll)) * 0.5));
return [sw, $add(roll, ex)];
 }, ["pitch", "roll", "hip_back"]);
_plant = $f((a, t) => { let _plant_layer, wk, $1; wk = $b.getattr(a, "_wk", null);
if ((wk == null)) { $1 = $D([["win", []], ["segs", []]]); wk = $1; a._wk = $1;
_plant_layer = $f((actor, tt) => { let fn, out, pitch, rc, roll, s0, s1, sw, t0, t1, u, w, $1, $2, $3, $4, $5, $6; w = null;
for ($1 of $it($g(actor._wk, "win"))) { $2 = $un($1, 2); t0 = $2[0]; t1 = $2[1]; if (($cmp((t0 - 1e-09), tt) <= 0)) { if (((t1 == null) || ($cmp(tt, t1) <= 0))) { w = 1.0;
} else { if (($cmp(tt, $add(t1, $g(P, "plant_fade"))) <= 0)) { u = ($sub(tt, t1) / $g(P, "plant_fade"));
w = (0.5 + (0.5 * math.cos($mul(math.pi, u))));
}
}
}
}
if (!$T(w)) { return $D([]);
}
$3 = false; for ($4 of $it($b.reversed($g(actor._wk, "segs")))) { $5 = $un($4, 3); s0 = $5[0]; s1 = $5[1]; fn = $5[2]; if ((($cmp((s0 - 1e-09), tt) <= 0) && ($cmp(tt, s1) <= 0))) { out = fn(actor, tt);
$3 = true; break;
}
} if (!$3) { pitch = actor._raw("torso.pitch", tt);
roll = actor._raw("torso.roll", tt);
$6 = $un(_leg_comp(pitch, roll), 2); sw = $6[0]; rc = $6[1];
out = $D([["legs.swing", sw], ["lleg.raise", (-rc)], ["rleg.raise", rc]]);
}
if ((w < 1)) { out = (($x) => { const $r = $D(); let k, v, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); k = $2[0]; v = $2[1]; $r.set(k, $mul(v, w)); } return $r; })($m.items(out));
}
return out;
 }, ["actor", "tt"]);
a.layer(_plant_layer);
}
if ((!$T($g(wk, "win")) || (($g($g($g(wk, "win"), (-1)), 1) != null) && ($cmp($g($g($g(wk, "win"), (-1)), 1), t) < 0)))) { $m.append($g(wk, "win"), [t, null]);
}
 }, ["a", "t"]);
release = $f((a, t) => { let wk; wk = $b.getattr(a, "_wk", null);
if (($T(wk) && $T($g(wk, "win")) && ($g($g($g(wk, "win"), (-1)), 1) == null))) { $s($g(wk, "win"), (-1), [$g($g($g(wk, "win"), (-1)), 0), t]);
}
return t;
 }, ["a", "t"]);
_yaw_lag_layer = $f((a) => { let _yl; if ($T($b.getattr(a, "_walk_yawlag", false))) { return null;
}
a._walk_yawlag = true;
$s(a.spring, "root.yaw", $g(P, "turn_spring"));
_yl = $f((actor, t) => { let hd, tw, y0, y1, y2; y0 = actor._raw("root.yaw", t);
y1 = actor._raw("root.yaw", $sub(t, $g(P, "turn_body_lag")));
y2 = actor._raw("root.yaw", $sub($sub(t, $g(P, "turn_body_lag")), $g(P, "turn_head_lag")));
tw = _sat($sub(y1, y0), $g(P, "turn_twist_max"));
hd = _sat($sub(y2, y1), $g(P, "turn_twist_max"));
if ((($b.abs(tw) < 0.0001) && ($b.abs(hd) < 0.0001))) { return $D([]);
}
return $D([["torso.twist", tw], ["head.turn", hd], ["lleg.twist", tw], ["rleg.twist", (-tw)]]);
 }, ["actor", "t"]);
a.layer(_yl);
 }, ["a"]);
turn = $f((a, t, yaw, scene = null, into_walk = false, side = null, whip = null) => { let ant, arm_in, arm_out, cur, delta, dur, k, lead, left, mag, trail, ty, $1, $2, $3, $4, $5, $6, $7, $8; _plant(a, t);
_yaw_lag_layer(a);
cur = a.value("root.yaw", t);
yaw = _near(yaw, cur);
if (((side != null) && ($b.abs(($b.abs($sub(yaw, cur)) - 180)) < 1))) { yaw = $add(cur, $mul(180, side));
}
delta = $sub(yaw, cur);
if (($b.abs(delta) < 2)) { return t;
}
mag = $b.abs(delta);
whip = ((whip == null) ? into_walk : whip);
dur = ($T(whip) ? $g(P, "whip_time") : $b.max($mul(1.0, F), $mul($g(P, "turn_time_180"), math.sqrt((mag / 180.0)))));
left = (delta > 0);
$1 = $un(($T(left) ? ["lleg", "rleg"] : ["rleg", "lleg"]), 2); lead = $1[0]; trail = $1[1];
$2 = $un(($T(left) ? ["rarm", "larm"] : ["larm", "rarm"]), 2); arm_out = $2[0]; arm_in = $2[1];
k = $b.min(1.0, (mag / 90.0));
ant = $g(P, "turn_dip_time");
if ($T(into_walk)) { ($3 = a, $ck($3.move, $3, [t, ant, $D([["root.z", $g(P, "walk_turn_rise")], [$add(lead, ".swing"), $mul($mul($g(P, "turn_kick"), 0.6), k)]])], [["ease", "out"]]));
} else { ($4 = a, $ck($4.move, $4, [t, ant, $D([["root.z", $mul((-$g(P, "turn_dip")), k)], ["torso.pitch", $mul($g(P, "turn_crouch"), k)], ["torso.roll", $mul($mul($g(P, "turn_roll"), k), ($T(left) ? 1 : (-1)))], ["head.nod", $mul($g(P, "turn_crouch_head"), k)], ["arms.raise", $mul((-6), k)], [$add(lead, ".swing"), $mul($g(P, "turn_kick"), k)]])], [["ease", "out"]]));
}
ty = $add(t, ant);
($5 = a, $ck($5.move, $5, [ty, dur, $D([["root.yaw", yaw]])], [["ease", "linear"]]));
($6 = a, $ck($6.move, $6, [ty, $add(dur, F), $D([[$add(lead, ".swing"), 0], ["torso.roll", 0], ["root.z", 0.0]])], [["ease", "smooth"]]));
if (!$T(into_walk)) { ($7 = a, $ck($7.move, $7, [ty, dur, $D([["torso.pitch", 0], ["head.nod", 0], ["head.tilt", $mul($mul((-$g(P, "turn_tilt")), ($T(left) ? 1 : (-1))), k)], [$add(arm_out, ".raise"), $mul($g(P, "turn_arm_out"), k)], [$add(arm_in, ".raise"), $mul($g(P, "turn_arm_in"), k)]])], [["ease", "out"]]));
($8 = a, $ck($8.move, $8, [$add($add(ty, dur), $mul(2, F)), $mul(3, F), $D([["head.tilt", 0], ["arms.raise", 0]])], [["ease", "smooth"]]));
}
return $add(ty, dur);
 }, ["a", "t", "yaw", "scene", "into_walk", "side", "whip"]);
face = $f((...$a) => { const $k = $kw($a); let [a, t, x, y, scene, $v, kw] = $bind($a, $k, ["a", "t", "x", "y", "scene"], 5, false); if (scene === undefined) scene = null;let ax, ay, $1, $2; $1 = a.value("root.x", t); $2 = a.value("root.y", t); ax = $1; ay = $2;
return $ck(turn, null, [a, t, _heading(ax, ay, x, y)], [["scene", scene], ...$ent(kw)]);
 }, ["a", "t", "x", "y", "scene"], true);
stop = $f((a, t, gait = "walk", scene = null) => { let G, end_nod, end_pitch, lean, t0, t1, t2, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10; _plant(a, t);
G = $m.get($g(P, "gaits"), gait, $g($g(P, "gaits"), "walk"));
t0 = $sub(t, $g(P, "stop_lead"));
lean = $g(G, "lean");
($1 = a, $ck($1.move, $1, [t0, $g(P, "stop_in"), $D([["torso.pitch", $add(lean, $m.get(G, "stop_extra", $g(P, "stop_extra")))], ["head.nod", $add($g(G, "head_nod"), $g(P, "stop_head"))]])], [["ease", "out"]]));
t1 = $add(t0, $g(P, "stop_in"));
$2 = $un(((gait === "stagger") ? [$mul($g(G, "lean"), 0.6), $mul($g(G, "head_nod"), 0.8)] : [0.0, 0.0]), 2); end_pitch = $2[0]; end_nod = $2[1];
t2 = ($3 = a, $ck($3.move, $3, [t, $g(P, "stop_out"), $D([["torso.pitch", end_pitch]])], [["ease", "smooth"]]));
($4 = a, $ck($4.move, $4, [$add(t, F), $g(P, "stop_out"), $D([["head.nod", end_nod]])], [["ease", "smooth"]]));
($5 = a, $ck($5.move, $5, [$sub(t, $mul(1, F)), $mul(1.5, F), $D([["root.z", (-$g(P, "stop_dip"))]])], [["ease", "out"]]));
($6 = a, $ck($6.move, $6, [$add(t, $mul(0.5, F)), $mul(2.5, F), $D([["root.z", 0]])], [["ease", "smooth"]]));
if ((gait === "carry")) { ($7 = a, $ck($7.move, $7, [t, $mul(1.5, F), $D([["arms.swing", $sub($g(G, "carry_swing"), $g(G, "load_bob"))]])], [["ease", "out"]]));
($8 = a, $ck($8.move, $8, [$add(t, $mul(1.5, F)), $mul(2.5, F), $D([["arms.swing", $g(G, "carry_swing")]])], [["ease", "smooth"]]));
} else { if ((gait !== "stagger")) { ($9 = a, $ck($9.move, $9, [t0, $g(P, "stop_in"), $D([["arms.swing", $g(P, "stop_arms")]])], [["ease", "out"]]));
($10 = a, $ck($10.move, $10, [$b.max(t1, t), $add($g(P, "stop_out"), F), $D([["arms.swing", 0], ["arms.raise", 0]])], [["ease", "smooth"]]));
}
}
return t2;
 }, ["a", "t", "gait", "scene"]);
_profile = $f((D, v, ta, td) => { let T, s, tc, vel; tc = (((D / v) - (ta / 2)) - (td / 2));
if ((tc < 0)) { v = (D / ((ta / 2) + (td / 2)));
tc = 0.0;
}
T = $add($add(ta, tc), td);
s = $f((t) => { let s1, s2, u; if ((t <= 0)) { return 0.0;
}
if (($cmp(t, ta) < 0)) { return $mul(v, ((t / 2) - ((ta / $mul(2, math.pi)) * math.sin(($mul(math.pi, t) / ta)))));
}
s1 = ($mul(v, ta) / 2);
if (($cmp(t, $add(ta, tc)) < 0)) { return $add(s1, $mul(v, $sub(t, ta)));
}
s2 = $add(s1, $mul(v, tc));
if (($cmp(t, T) < 0)) { u = $sub($sub(t, ta), tc);
return $add(s2, $mul(v, (u - ($mul(u, u) / $mul(2, td)))));
}
return D;
 }, ["t"]);
vel = $f((t) => { if (((t <= 0) || ($cmp(t, T) >= 0))) { return 0.0;
}
if (($cmp(t, ta) < 0)) { return $mul(v, (0.5 - (0.5 * math.cos(($mul(math.pi, t) / ta)))));
}
if (($cmp(t, $add(ta, tc)) < 0)) { return v;
}
return $mul(v, (1 - ($sub($sub(t, ta), tc) / td)));
 }, ["t"]);
return [T, s, vel, v];
 }, ["D", "v", "ta", "td"]);
_t_at = $f((s_of, target, T) => { let _, hi, lo, mid, $1, $2, $3; $1 = 0.0; $2 = T; lo = $1; hi = $2;
for ($3 of $it($b.range(50))) { _ = $3; mid = ($add(lo, hi) / 2);
if (($cmp(s_of(mid), target) < 0)) { lo = mid;
} else { hi = mid;
}
}
return hi;
 }, ["s_of", "target", "T"]);
_swing_ease = $f((u) => { let w; u = $b.max(0.0, $b.min(1.0, u));
w = $b.min(1.0, (u / 0.85));
return (0.5 - (0.5 * math.cos($mul(math.pi, (1 - Math.pow((1 - w), 1.4))))));
 }, ["u"]);
_feet = $f((phi, nsteps, d, sh) => { let back, e, h, j, shk, st, stance_off, sw, u, uo; shk = $f((k) => { return (((1 <= k) && ($cmp(k, nsteps) < 0)) ? sh : 0.0);
 }, ["k"]);
j = $b.int(math.floor(phi));
u = $sub(phi, j);
h = (d / 2);
stance_off = $sub($sub(h, $mul(u, d)), shk(j));
uo = $g(P, "toe_off");
if ((j === 0)) { sw = $mul($sub(h, shk(1)), _swing_ease($mul((u - 0.5), 2)));
} else { back = ((-h) - shk((j - 1)));
if (($cmp(u, uo) < 0)) { sw = $sub(back, $mul(u, d));
} else { st = $sub(back, $mul(uo, d));
if (($cmp(phi, nsteps) >= 0)) { e = _swing_ease(($sub(u, uo) / (0.4 - uo)));
sw = $mul(st, (1 - e));
} else { e = _swing_ease(($sub(u, uo) / (1 - uo)));
sw = $add($mul(st, (1 - e)), $mul($sub(h, shk((j + 1))), e));
}
}
}
if (($mod(j, 2) === 0)) { return [stance_off, sw, u];
}
return [sw, stance_off, u];
 }, ["phi", "nsteps", "d", "sh"]);
walk = $f((a, t, x, y, scene = null, gait = "walk", stop_at_end = true) => { let A, D, G, T, _walk, ax, ay, bdel, bob, bobn, contacts, cur, d, d0, dx, dy, g, hd, k, limp, n, phi_at, pose, ref, s_of, sgn, sh, t0, t1, tc, te, tk, v, v_of, vc, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16; G = $g($g(P, "gaits"), gait);
_plant(a, t);
$1 = a.value("root.x", t); $2 = a.value("root.y", t); ax = $1; ay = $2;
$3 = $sub(x, ax); $4 = $sub(y, ay); dx = $3; dy = $4;
D = math.hypot(dx, dy);
if ((D < 0.1)) { return t;
}
hd = _heading(ax, ay, x, y);
cur = a.value("root.yaw", t);
if (($b.abs($sub(_near(hd, cur), cur)) > 10)) { te = $ck(turn, null, [a, t, hd], [["scene", scene], ["into_walk", true]]);
t0 = $b.max(t, $add($sub(te, $g(P, "whip_time")), $g(P, "walk_turn_overlap")));
} else { _yaw_lag_layer(a);
($5 = a, $ck($5.move, $5, [t, $mul(2, F), $D([["root.yaw", _near(hd, cur)]])], [["ease", "smooth"]]));
t0 = t;
}
d0 = $mul($mul(2, LEG), math.sin(math.radians($g(G, "amp"))));
n = $b.max(1, $b.int($b.round((D / d0))));
d = (D / n);
v = (d / $g(G, "step"));
$6 = $un(_profile(D, v, $g(G, "accel"), $g(G, "decel")), 4); T = $6[0]; s_of = $6[1]; v_of = $6[2]; vc = $6[3];
contacts = (($x) => { const $r = []; let k, $1; for ($1 of $it($x)) { k = $1; $r.push(_t_at(s_of, $mul((k - 0.5), d), T)); } return $r; })($b.range(1, (n + 1)));
if ($T($g(P, "grid_fps"))) { g = (1.0 / $g(P, "grid_fps"));
ref = $add(t0, $g(contacts, $b.min(1, (n - 1))));
t0 = $iadd(t0, $sub($mul(math.ceil(((ref / g) - 1e-06)), g), ref));
}
t1 = $add(t0, T);
a.hold(t0, ["root.x", "root.y"]);
$g(a.ch, "root.x").key(t1, x, $f((u) => { return (s_of($mul(u, T)) / D);
 }, ["u"]));
$g(a.ch, "root.y").key(t1, y, $f((u) => { return (s_of($mul(u, T)) / D);
 }, ["u"]));
pose = $D([["torso.pitch", $g(G, "lean")], ["head.nod", $g(G, "head_nod")]]);
if ((gait === "carry")) { $m.update(pose, $D([["arms.swing", $g(G, "carry_swing")], ["arms.raise", $g(G, "carry_raise")]]));
} else { if ((gait === "stagger")) { $m.update(pose, $D([["arms.swing", $g(G, "face_swing")], ["arms.raise", $g(G, "face_raise")]]));
} else { $m.update(pose, $D([["arms.raise", $m.get(G, "arm_raise", 0.0)], ["arms.swing", $m.get(G, "arm_fwd", 0.0)]]));
}
}
($7 = a, $ck($7.move, $7, [t0, $mul(3, F), pose], [["ease", "out"]]));
for ($8 of $it($ck($b.enumerate, null, [contacts], [["start", 1]]))) { $9 = $un($8, 2); k = $9[0]; tc = $9[1]; tk = $add(t0, tc);
($10 = a, $ck($10.event, $10, [tk, "step"], [["gait", gait]]));
if ($T($m.get(G, "arm"))) { A = $mul($g(G, "arm"), ((k === 1) ? 0.7 : 1.0));
sgn = (($mod(k, 2) === 1) ? 1 : (-1));
($11 = a, $ck($11.move, $11, [$sub($add(tk, $g(G, "arm_lag")), F), $mul(2, F), $D([["larm.swing", $add($g(G, "arm_fwd"), $mul(sgn, A))], ["rarm.swing", $sub($g(G, "arm_fwd"), $mul(sgn, A))]])], [["ease", "out"]]));
}
if (((gait === "carry") && ($cmp(k, n) < 0))) { ($12 = a, $ck($12.move, $12, [tk, $mul(1.5, F), $D([["arms.swing", $sub($g(G, "carry_swing"), $g(G, "load_bob"))]])], [["ease", "out"]]));
($13 = a, $ck($13.move, $13, [$add(tk, $mul(1.5, F)), $mul(2, F), $D([["arms.swing", $g(G, "carry_swing")]])], [["ease", "smooth"]]));
}
}
$14 = $g(G, "bob"); $15 = $g(G, "bob_delay"); bob = $14; bdel = $15;
sh = math.sin(math.radians($g(G, "lean")));
limp = $m.get(G, "limp", 0.0);
phi_at = $f((tt) => { return (0.5 + (s_of($sub(tt, t0)) / d));
 }, ["tt"]);
bobn = $f((tt) => { let j, lf, ph; ph = phi_at($sub(tt, bdel));
j = $b.int(math.floor(ph));
lf = (1 + $mul(limp, ($T($mod(j, 2)) ? 1 : (-1))));
return $mul(lf, (0.5 - (0.5 * math.cos($mul($mul(2, math.pi), ph)))));
 }, ["tt"]);
_walk = $f((actor, tt) => { let _, hb, j, kk, lf, lo, lt, out, pb, ph, pitch, q, rc, rl, ro, roll_l, rt, sl, u, ue, w, $1, $2, $3, $4; w = (v_of($sub(tt, t0)) / vc);
ph = phi_at(tt);
j = $b.int(math.floor(ph));
$1 = $un(_feet(ph, n, d, sh), 3); lo = $1[0]; ro = $1[1]; u = $1[2];
pb = $mul($mul($g(G, "pitch_bob"), w), math.cos($mul($mul(2, math.pi), phi_at($sub(tt, bdel)))));
pitch = $add(actor._raw("torso.pitch", tt), pb);
hb = math.sin(math.radians(pitch));
lt = $add(_asind(($add(lo, hb) / LEG)), pitch);
rt = $add(_asind(($add(ro, hb) / LEG)), pitch);
lf = (1 + $mul(limp, ($T($mod(j, 2)) ? 1 : (-1))));
roll_l = $mul($mul($mul($g(G, "roll"), w), lf), math.sin($mul(math.pi, ph)));
rl = $add(roll_l, actor._raw("torso.roll", tt));
$2 = $un(_leg_comp(0.0, rl), 2); _ = $2[0]; rc = $2[1];
out = $D([["lleg.swing", lt], ["rleg.swing", rt], ["root.z", $mul($mul(bob, w), bobn(tt))], ["torso.pitch", pb], ["torso.roll", roll_l], ["lleg.raise", (-rc)], ["rleg.raise", rc]]);
if ($T($m.get(G, "swing_raise"))) { ue = (($cmp(ph, n) >= 0) ? 0.4 : 1.0);
q = $b.max(0.0, $b.min(1.0, ($sub($sub(ph, j), $g(P, "toe_off")) / $sub(ue, $g(P, "toe_off")))));
kk = $mul(math.sin($mul(math.pi, q)), ((j > 0) ? 1.0 : 0.0));
sl = (($mod(j, 2) === 0) ? "rleg.raise" : "lleg.raise");
$3 = out; $4 = sl; $s($3, $4, $iadd($g($3, $4), $mul($g(G, "swing_raise"), kk)));
}
$s(out, "head.nod", $add($mul($mul($mul((-0.6), $g(G, "pitch_bob")), w), math.cos($mul($mul(2, math.pi), phi_at($sub(tt, F))))), $mul($mul($mul($g(G, "head_bob"), w), (0.5 - bobn($sub(tt, $mul(1.25, F))))), 2)));
return out;
 }, ["actor", "tt"]);
$m.append($g(a._wk, "segs"), [t0, t1, _walk]);
if (!$T(stop_at_end)) { return t1;
}
if (((scene != null) && $in(gait, ["run", "scurry"]))) { ($16 = scene, $ck($16.effect, $16, [$sub(t1, $mul(2, F)), "dust"], [["pos", [(x + ((dx / D) * 0.8)), (y + ((dy / D) * 0.8)), 0.0]]]));
}
return $ck(stop, null, [a, t1], [["gait", gait], ["scene", scene]]);
 }, ["a", "t", "x", "y", "scene", "gait", "stop_at_end"]);
});
$modulo("jump", ($M) => { let F, P, REST_CH, _air_arms, _air_legs, _arc, _face, _legs, _lr, _pivot, _rest, _travel_frame, _zch, _zkey, anim, hop, jump, land, math, os, pop_up, sys, tantrum_hops;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get F() { return F; }, set F(v) { F = v; }, get P() { return P; }, set P(v) { P = v; }, get REST_CH() { return REST_CH; }, set REST_CH(v) { REST_CH = v; }, get _air_arms() { return _air_arms; }, set _air_arms(v) { _air_arms = v; }, get _air_legs() { return _air_legs; }, set _air_legs(v) { _air_legs = v; }, get _arc() { return _arc; }, set _arc(v) { _arc = v; }, get _face() { return _face; }, set _face(v) { _face = v; }, get _legs() { return _legs; }, set _legs(v) { _legs = v; }, get _lr() { return _lr; }, set _lr(v) { _lr = v; }, get _pivot() { return _pivot; }, set _pivot(v) { _pivot = v; }, get _rest() { return _rest; }, set _rest(v) { _rest = v; }, get _travel_frame() { return _travel_frame; }, set _travel_frame(v) { _travel_frame = v; }, get _zch() { return _zch; }, set _zch(v) { _zch = v; }, get _zkey() { return _zkey; }, set _zkey(v) { _zkey = v; }, get anim() { return anim; }, set anim(v) { anim = v; }, get hop() { return hop; }, set hop(v) { hop = v; }, get jump() { return jump; }, set jump(v) { jump = v; }, get land() { return land; }, set land(v) { land = v; }, get math() { return math; }, set math(v) { math = v; }, get os() { return os; }, set os(v) { os = v; }, get pop_up() { return pop_up; }, set pop_up(v) { pop_up = v; }, get sys() { return sys; }, set sys(v) { sys = v; }, get tantrum_hops() { return tantrum_hops; }, set tantrum_hops(v) { tantrum_hops = v; }, }));
math = $imp("math");
os = $imp("os");
sys = $imp("sys");
anim = $imp("anim");
F = (1 / 30.0);
P = $D([["crouch_fr", 2.0], ["crouch_hold_fr", 1.0], ["crouch_sink", 0.2], ["crouch_pitch", 32.0], ["crouch_roll", 20.0], ["crouch_nod", 20.0], ["crouch_arms", $D([["swing_w", 85.0], ["raise", (-45.0)]])], ["crouch_legs", [32.0, (-28.0)]], ["unroll_fr", 2.0], ["arms_lead_fr", 1.0], ["air_fr", 5.5], ["clearance", 0.7], ["arc_pow", 2.6], ["air_pitch", (-14.0)], ["air_side", 12.0], ["air_nod", (-12.0)], ["air_arms", [130.0, 105.0]], ["air_arm_swing", 15.0], ["air_arms_fwd", [150.0, (-45.0)]], ["air_legs", [50.0, (-40.0)]], ["air_drift", 10.0], ["land_sink", 0.28], ["land_sink_fr", 1.5], ["land_hold_fr", 0.75], ["land_rise_fr", 4.5], ["land_over", 0.035], ["land_under", 0.02], ["land_settle_fr", 5.0], ["land_stretch", $D([["torso.pitch", (-6.0)], ["head.nod", (-10.0)]])], ["land_pitch", 34.0], ["land_nod", 22.0], ["land_arms", $D([["swing_w", (-30.0)], ["raise", 25.0]])], ["land_legs", [40.0, (-35.0)]], ["land_splay", 20.0], ["land_slide", 0.03], ["dust_spread", 2.2], ["face_crouch", "angry"], ["face_air", "joy"], ["face_land", null], ["hop_up_fr", 1.5], ["hop_apex_fr", 0.75], ["hop_down_fr", 1.5], ["hop_height", 0.5], ["hop_arms", 78.0], ["hop_land_sink", 0.1], ["hop_face", "joy"], ["tantrum_dip", 0.2], ["tantrum_heights", [0.5, 0.42, 0.55]], ["tantrum_airs", [6.0, 5.0, 6.5]], ["tantrum_roll", [18.0, (-12.0), 15.0]], ["tantrum_land_fr", 3.0], ["tantrum_face", "scream"], ["pop_rise", 1.7], ["pop_over", 0.28], ["pop_arms", 105.0], ["rest", $D([])]]);
REST_CH = ["torso.pitch", "torso.roll", "torso.twist", "head.nod", "head.turn", "head.tilt", "larm.swing", "larm.raise", "rarm.swing", "rarm.raise", "lleg.swing", "lleg.raise", "rleg.swing", "rleg.raise"];
_zch = $f((a) => { let _jump_z_layer, ch, $1; ch = $b.getattr(a, "_jump_z", null);
if ((ch == null)) { $1 = anim.Channel(0.0); ch = $1; a._jump_z = $1;
_jump_z_layer = a.layer($f((actor, t) => { if (!$T(ch.keys)) { return $D([]);
}
return $D([["root.z", ch.sample(t)]]);
 }, ["actor", "t"]));
}
return ch;
 }, ["a"]);
_zkey = $f((a, t, v, ease = "smooth") => { let ch; ch = _zch(a);
if (!$T(ch.keys)) { ch.key((-1.0), 0.0, "linear");
}
ch.key(t, v, ease);
 }, ["a", "t", "v", "ease"]);
_arc = (($d0) => $f((a, t0, dur, h, base0 = 0.0, base1 = 0.0, pw = null, step = $d0) => { let i, n, u, y, $1; pw = ((pw == null) ? $g(P, "arc_pow") : pw);
n = $b.max(2, $b.int($b.round((dur / step))));
for ($1 of $it($b.range(1, (n + 1)))) { i = $1; u = (i / n);
y = $add($add($mul(h, (1 - Math.pow($b.abs(($mul(2, u) - 1)), pw))), base0), $mul($sub(base1, base0), u));
_zkey(a, $add(t0, $mul(dur, u)), y, "linear");
}
 }, ["a", "t0", "dur", "h", "base0", "base1", "pw", "step"]))($mul(0.25, F));
_pivot = $f((a, t, v) => { let $1; if (($b.abs($sub(a.value("root.pivot", t), v)) > 1e-06)) { ($1 = a, $ck($1.move, $1, [t, $mul(0.5, F), $D([["root.pivot", v]])], [["ease", "linear"]]));
}
 }, ["a", "t", "v"]);
_travel_frame = $f((a, t, dx, dy) => { let d, fx, fy, rx, ry, $1, $2, $3; d = math.hypot(dx, dy);
if ((d < 1e-06)) { return [0.0, 0.0];
}
$1 = $un(a.forward(t), 2); fx = $1[0]; fy = $1[1];
$2 = fy; $3 = (-fx); rx = $2; ry = $3;
return [($add($mul(dx, fx), $mul(dy, fy)) / d), ($add($mul(dx, rx), $mul(dy, ry)) / d)];
 }, ["a", "t", "dx", "dy"]);
_legs = $f((pitch, front, back, lead = "l") => { let b, f, $1, $2; $1 = $add(pitch, front); $2 = $add(pitch, back); f = $1; b = $2;
return ((lead === "l") ? $D([["lleg.swing", f], ["rleg.swing", b]]) : $D([["lleg.swing", b], ["rleg.swing", f]]));
 }, ["pitch", "front", "back", "lead"]);
_air_legs = $f((pitch, along, side, lead) => { let bk, bl, fl, fr, k, out, $1; $1 = $un($g(P, "air_legs"), 2); fr = $1[0]; bk = $1[1];
out = _legs(pitch, fr, bk, lead);
if (($b.abs(side) > 0.2)) { fl = ((side < 0) ? "lleg" : "rleg");
bl = ((fl === "lleg") ? "rleg" : "lleg");
k = $b.min(1.0, $b.abs(side));
out = $D([[$add(fl, ".swing"), $add(pitch, $mul(fr, $b.max(0.25, along)))], [$add(fl, ".raise"), $mul($mul(fr, 0.8), k)], [$add(bl, ".swing"), $add(pitch, bk)], [$add(bl, ".raise"), $mul((-8.0), k)]]);
} else { $m.update(out, $D([["lleg.raise", 0.0], ["rleg.raise", 0.0]]));
}
return out;
 }, ["pitch", "along", "side", "lead"]);
_lr = $f((lead, v_lead, v_other, ch) => { let l, r, $1; $1 = $un(((lead === "l") ? [v_lead, v_other] : [v_other, v_lead]), 2); l = $1[0]; r = $1[1];
return $D([[$add("larm.", ch), l], [$add("rarm.", ch), r]]);
 }, ["lead", "v_lead", "v_other", "ch"]);
_air_arms = $f((lead, pitch, along, drift = 0.0) => { let back, out, up, $1; if ((along > 0.5)) { $1 = $un($g(P, "air_arms_fwd"), 2); up = $1[0]; back = $1[1];
out = _lr(lead, $sub($add(up, pitch), drift), $sub($add(back, pitch), drift), "swing");
$m.update(out, _lr(lead, 20.0, (35.0 + drift), "raise"));
return out;
}
out = _lr(lead, ($add($g($g(P, "air_arms"), 0), drift) - 180.0), ($sub($g($g(P, "air_arms"), 1), drift) - 180.0), "raise");
$s(out, "arms.swing", (180.0 - $sub($g(P, "air_arm_swing"), drift)));
return out;
 }, ["lead", "pitch", "along", "drift"]);
_rest = $f((a, t, dur, ease = "smooth") => { let pose, $1; pose = (($x) => { const $r = $D(); let c, $1; for ($1 of $it($x)) { c = $1; $r.set(c, $m.get($g(P, "rest"), c, 0.0)); } return $r; })(REST_CH);
($1 = a, $ck($1.move, $1, [t, dur, pose], [["ease", ease]]));
 }, ["a", "t", "dur", "ease"]);
_face = $f((a, t, name) => { if ($T(name)) { a.face(t, name);
}
 }, ["a", "t", "name"]);
jump = $f((a, t, dx = 0.0, dy = 0.0, height = null, scene = null, crouch = true, recover = true, lead = null) => { let air, along, ca, cp, h, lean_pitch, lean_roll, moving, s, side, t_land, ta, tc, th, tm, tu, x0, y0, $1, $2, $3, $4, $5, $6, $7, $8; h = ((height == null) ? $g(P, "clearance") : height);
air = $mul($mul($g(P, "air_fr"), F), math.sqrt(($b.max(0.15, h) / $g(P, "clearance"))));
$1 = $un(_travel_frame(a, t, dx, dy), 2); along = $1[0]; side = $1[1];
moving = (($b.abs(dx) + $b.abs(dy)) > 1e-06);
lean_pitch = $mul($g(P, "air_pitch"), (!$T(moving) ? 1.0 : $b.max(0.6, ((along > 0) ? along : 0.6))));
lean_pitch = $mul(lean_pitch, (1.0 - $mul(0.5, $b.min(1.0, $b.abs(side)))));
lean_roll = $mul((-$g(P, "air_side")), side);
cp = $g(P, "crouch_pitch");
if ((lead == null)) { lead = (($b.abs(side) > 0.3) ? ((side < 0) ? "r" : "l") : "l");
}
_pivot(a, $sub(t, $mul(1.5, F)), 1.0);
if ($T(crouch)) { tc = $add(t, $mul($g(P, "crouch_fr"), F));
th = $add(tc, $mul($g(P, "crouch_hold_fr"), F));
_face(a, $sub(t, F), $g(P, "face_crouch"));
_zkey(a, t, 0.0, "smooth");
_zkey(a, tc, (-$g(P, "crouch_sink")), "out");
_zkey(a, th, (-$g(P, "crouch_sink")), "linear");
ca = $g(P, "crouch_arms");
($2 = a, $ck($2.move, $2, [$sub(t, $mul(1.0, F)), $mul($g(P, "crouch_fr"), F), $D([...$ent($D([["torso.pitch", cp], ["torso.roll", $mul((-$g(P, "crouch_roll")), side)], ["head.nod", $g(P, "crouch_nod")], ["head.tilt", $mul((-8.0), side)], ["arms.swing", $add($g(ca, "swing_w"), cp)], ["arms.raise", $g(ca, "raise")], ["legs.raise", 0.0]])), ...[...$ent(_legs(cp, $g($g(P, "crouch_legs"), 0), $g($g(P, "crouch_legs"), 1), lead))]])], [["ease", "out"]]));
} else { th = t;
_zkey(a, t, _zch(a).sample(t), "linear");
}
_face(a, $sub(th, F), $g(P, "face_air"));
tu = $add(th, $mul($g(P, "unroll_fr"), F));
_zkey(a, tu, 0.0, "in");
t_land = $add(tu, air);
a.event(tu, "takeoff");
_arc(a, tu, air, h);
ta = $sub(th, $mul($g(P, "arms_lead_fr"), F));
($3 = a, $ck($3.move, $3, [ta, $mul(2.0, F), _air_arms(lead, lean_pitch, along)], [["ease", "out"]]));
($4 = a, $ck($4.move, $4, [$add(th, $mul(0.5, F)), $mul(1.75, F), $D([...$ent($D([["torso.pitch", lean_pitch], ["torso.roll", 0.0], ["head.nod", $g(P, "air_nod")], ["head.tilt", 0.0]])), ...[...$ent(_air_legs(lean_pitch, along, side, lead))]])], [["ease", "smooth"]]));
tm = $add(th, $mul(1.5, F));
($5 = a, $ck($5.move, $5, [tm, $b.max(F, $sub($sub(t_land, $mul(2.5, F)), tm)), $D([...$ent(_air_arms(lead, $mul(lean_pitch, 0.85), along, $g(P, "air_drift"))), ...[...$ent($D([["torso.pitch", $mul(lean_pitch, 0.85)], ["torso.roll", lean_roll]]))]])], [["ease", "smooth"]]));
if ($T(moving)) { $6 = a.value("root.x", tu); $7 = a.value("root.y", tu); x0 = $6; y0 = $7;
s = $g(P, "land_slide");
a.hold(tu, ["root.x", "root.y"]);
$g(a.ch, "root.x").key(t_land, $add(x0, $mul(dx, (1 - s))), "linear");
$g(a.ch, "root.y").key(t_land, $add(y0, $mul(dy, (1 - s))), "linear");
$g(a.ch, "root.x").key($add(t_land, $mul(1.5, F)), $add(x0, dx), "out");
$g(a.ch, "root.y").key($add(t_land, $mul(1.5, F)), $add(y0, dy), "out");
}
($8 = a, $ck($8.move, $8, [$sub(t_land, $mul(2.0, F)), $mul(1.5, F), $D([...$ent(_legs($mul(lean_pitch, 0.5), 25.0, (-12.0), lead)), ...[...$ent($D([["lleg.raise", 6.0], ["rleg.raise", 6.0]]))]])], [["ease", "smooth"]]));
return $ck(land, null, [a, t_land], [["scene", scene], ["recover", recover], ["lead", lead], ["side", side]]);
 }, ["a", "t", "dx", "dy", "height", "scene", "crouch", "recover", "lead"]);
land = $f((a, t, scene = null, sink = null, recover = true, lead = "l", side = 0.0, heavy = 1.0) => { let la, lp, rise, s, st, tb, te, th, tp, tq, $1, $2, $3, $4, $5; ($1 = a, $ck($1.event, $1, [t, "land"], [["heavy", heavy]]));
s = $mul(((sink == null) ? $g(P, "land_sink") : sink), heavy);
tb = $add(t, $mul($mul($g(P, "land_sink_fr"), F), (1 + $mul(0.3, (heavy - 1)))));
th = $add(tb, $mul($g(P, "land_hold_fr"), F));
_pivot(a, $sub(t, $mul(2.0, F)), 1.0);
_zkey(a, t, 0.0, "in");
_zkey(a, tb, (-s), "out");
_zkey(a, th, (-s), "linear");
lp = $mul($g(P, "land_pitch"), $b.min(1.6, heavy));
la = $g(P, "land_arms");
($2 = a, $ck($2.move, $2, [$sub(t, $mul(2.5, F)), $mul(1.5, F), $D([["arms.raise", $g(la, "raise")], ["arms.swing", $add($g(la, "swing_w"), lp)]])], [["ease", "in"]]));
($3 = a, $ck($3.move, $3, [$sub(t, $mul(1.0, F)), $mul(1.5, F), $D([...$ent($D([["torso.pitch", lp], ["torso.roll", $mul($mul(0.4, $g(P, "crouch_roll")), side)], ["head.nod", $g(P, "land_nod")], ["legs.raise", $g(P, "land_splay")]])), ...[...$ent(_legs(lp, $g($g(P, "land_legs"), 0), $g($g(P, "land_legs"), 1), lead))]])], [["ease", "out"]]));
_face(a, t, $g(P, "face_land"));
if ((scene != null)) { ($4 = scene, $ck($4.effect, $4, [t, "dust"], [["pos", [a.value("root.x", t), a.value("root.y", t), 0.0]], ["spread", $g(P, "dust_spread")], ["n", 7]]));
}
if (!$T(recover)) { return th;
}
rise = $mul($g(P, "land_rise_fr"), F);
tp = $add(th, rise);
_zkey(a, tp, $g(P, "land_over"), "smooth");
tq = $add(tp, $mul($mul(0.45, $g(P, "land_settle_fr")), F));
_zkey(a, tq, (-$g(P, "land_under")), "smooth");
te = $add(tp, $mul($g(P, "land_settle_fr"), F));
_zkey(a, te, 0.0, "smooth");
st = $D([...$ent($g(P, "land_stretch")), ...[...$ent((($x) => { const $r = $D(); let c, $1; for ($1 of $it($x)) { c = $1; if (!!$in(c, $g(P, "land_stretch"))) continue; $r.set(c, $m.get($g(P, "rest"), c, 0.0)); } return $r; })(REST_CH))]]);
($5 = a, $ck($5.move, $5, [th, $mul(2.5, F), st], [["ease", "smooth"]]));
$ck(_rest, null, [a, $add(th, $mul(2.5, F)), $mul(2.5, F)], [["ease", "smooth"]]);
_pivot(a, te, 0.0);
return te;
 }, ["a", "t", "scene", "sink", "recover", "lead", "side", "heavy"]);
hop = $f((a, t, height = null, scene = null, arms = null) => { let ap, ar, dn, h, tl, up, $1, $2, $3, $4, $5, $6, $7, $8, $9; h = ((height == null) ? $g(P, "hop_height") : height);
ar = ((arms == null) ? $g(P, "hop_arms") : arms);
$1 = $mul($g(P, "hop_up_fr"), F); $2 = $mul($g(P, "hop_apex_fr"), F); $3 = $mul($g(P, "hop_down_fr"), F); up = $1; ap = $2; dn = $3;
_face(a, $sub(t, F), $g(P, "hop_face"));
_pivot(a, $sub(t, $mul(1.5, F)), 1.0);
_zkey(a, t, 0.0, "smooth");
_zkey(a, $add(t, up), h, "out");
_zkey(a, $add($add(t, up), ap), $mul(h, 0.96), "smooth");
tl = $add($add($add(t, up), ap), dn);
($4 = a, $ck($4.event, $4, [$add(t, up), "takeoff"], [["small", true]]));
($5 = a, $ck($5.event, $5, [tl, "land"], [["heavy", 0.5]]));
_zkey(a, tl, 0.0, "in");
_zkey(a, $add(tl, $mul(1.0, F)), (-$g(P, "hop_land_sink")), "out");
_zkey(a, $add(tl, $mul(3.5, F)), 0.02, "smooth");
_zkey(a, $add(tl, $mul(6.0, F)), 0.0, "smooth");
($6 = a, $ck($6.move, $6, [$sub(t, $mul(0.5, F)), $mul(1.5, F), $D([["arms.raise", ar], ["arms.swing", 10.0], ["torso.pitch", (-6.0)], ["head.nod", (-10.0)], ["lleg.swing", 8.0], ["rleg.swing", (-8.0)], ["legs.raise", 6.0]])], [["ease", "out"]]));
($7 = a, $ck($7.move, $7, [$sub(tl, $mul(1.0, F)), $mul(2.0, F), $D([["arms.raise", 8.0], ["arms.swing", 0.0], ["torso.pitch", 3.0], ["head.nod", 4.0], ["legs.swing", 0.0], ["legs.raise", 0.0]])], [["ease", "smooth"]]));
($8 = a, $ck($8.move, $8, [$add(tl, $mul(1.5, F)), $mul(3.0, F), $D([["torso.pitch", 0.0], ["head.nod", 0.0], ["arms.raise", 0.0]])], [["ease", "smooth"]]));
if ((scene != null)) { ($9 = scene, $ck($9.effect, $9, [tl, "dust"], [["pos", [a.value("root.x", tl), a.value("root.y", tl), 0.0]], ["spread", 1.2], ["n", 5], ["size", 0.35]]));
}
_pivot(a, $add(tl, $mul(6.0, F)), 0.0);
return $add(tl, $mul(6.0, F));
 }, ["a", "t", "height", "scene", "arms"]);
tantrum_hops = $f((a, t, n = 3, scene = null) => { let air, dip, gap, hgt, hi, i, lo, r0, r1, r2, sg, te, tl, ts, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11; $1 = $un($g(P, "tantrum_roll"), 3); r0 = $1[0]; r1 = $1[1]; r2 = $1[2];
dip = $g(P, "tantrum_dip");
gap = $mul($g(P, "tantrum_land_fr"), F);
_face(a, $sub(t, $mul(2, F)), $g(P, "tantrum_face"));
_pivot(a, $sub(t, $mul(2.5, F)), 1.0);
($2 = a, $ck($2.move, $2, [$sub(t, $mul(1.0, F)), $mul(1.0, F), $D([["torso.pitch", 15.0], ["head.nod", 15.0], ["arms.raise", 20.0]])], [["ease", "out"]]));
($3 = a, $ck($3.move, $3, [$add(t, $mul(0.5, F)), $mul(1.5, F), $D([["torso.pitch", (-4.0)]])], [["ease", "out"]]));
_zkey(a, t, 0.0, "smooth");
_zkey(a, $add(t, $mul(1.0, F)), (-dip), "out");
_zkey(a, $add(t, $mul(1.5, F)), (-dip), "linear");
ts = $add(t, $mul(1.5, F));
tl = ts;
for ($4 of $it($b.range(n))) { i = $4; sg = (($mod(i, 2) === 0) ? 1 : (-1));
hgt = $g($g(P, "tantrum_heights"), $mod(i, $b.len($g(P, "tantrum_heights"))));
air = $mul($g($g(P, "tantrum_airs"), $mod(i, $b.len($g(P, "tantrum_airs")))), F);
$ck(_arc, null, [a, ts, air, $add(hgt, $mul(dip, 0.5))], [["base0", (-dip)], ["base1", 0.0], ["pw", 2.0]]);
tl = $add(ts, air);
$5 = $un(((sg > 0) ? [130.0, 100.0] : [100.0, 130.0]), 2); hi = $5[0]; lo = $5[1];
($6 = a, $ck($6.move, $6, [$sub(ts, $mul(1.0, F)), $mul(1.0, F), $D([["head.tilt", $mul(25.0, sg)], ["head.nod", (-25.0)]])], [["ease", "out"]]));
($7 = a, $ck($7.move, $7, [$sub(ts, $mul(0.5, F)), $mul(1.5, F), $D([["torso.roll", $mul(r0, sg)], ["larm.raise", (hi - 180.0)], ["rarm.raise", (lo - 180.0)], ["arms.swing", 170.0], ["lleg.raise", ((sg > 0) ? 35.0 : 12.0)], ["rleg.raise", ((sg > 0) ? 12.0 : 35.0)], ["lleg.swing", $mul(10.0, sg)], ["rleg.swing", $mul((-10.0), sg)]])], [["ease", "out"]]));
($8 = a, $ck($8.move, $8, [$add(ts, $mul(air, 0.15)), $mul(2.0, F), $D([["torso.roll", $mul(r1, sg)], ["head.tilt", $mul((-10.0), sg)]])], [["ease", "smooth"]]));
($9 = a, $ck($9.move, $9, [$sub(tl, $mul(1.0, F)), $mul(1.5, F), $D([["torso.roll", $mul($mul(r2, sg), 0.6)], ["legs.swing", 0.0], ["legs.raise", 4.0], ["head.nod", (-8.0)]])], [["ease", "out"]]));
if ((scene != null)) { ($10 = scene, $ck($10.effect, $10, [tl, "dust"], [["pos", [a.value("root.x", tl), a.value("root.y", tl), 0.0]], ["spread", 1.2], ["n", 5], ["size", 0.35]]));
}
if (($cmp(i, (n - 1)) < 0)) { _zkey(a, $add(tl, $mul(1.0, F)), (-dip), "out");
ts = $add(tl, gap);
_zkey(a, ts, (-dip), "linear");
}
}
_zkey(a, $add(tl, $mul(1.0, F)), (-0.12), "out");
_zkey(a, $add(tl, gap), 0.0, "smooth");
te = $add(tl, $mul(1.5, F));
($11 = a, $ck($11.move, $11, [$sub(te, $mul(1.0, F)), $mul(2.0, F), $D([["arms.raise", 10.0], ["arms.swing", 0.0], ["torso.roll", 0.0], ["head.tilt", 0.0]])], [["ease", "smooth"]]));
_rest(a, $add(te, $mul(1.0, F)), $mul(3.0, F));
_pivot(a, $add(te, $mul(6.0, F)), 0.0);
return $add(te, $mul(6.0, F));
 }, ["a", "t", "n", "scene"]);
pop_up = $f((a, t, rise = null, over = null, scene = null) => { let v0, $1, $2; rise = ((rise == null) ? $g(P, "pop_rise") : rise);
over = ((over == null) ? $g(P, "pop_over") : over);
v0 = _zch(a).sample($sub(t, $mul(4, F)));
_zkey(a, ($sub(t, $mul(4, F)) - 0.001), v0, "linear");
_zkey(a, $sub(t, $mul(4, F)), (-rise), "linear");
_zkey(a, t, (-rise), "linear");
_zkey(a, $add(t, $mul(2, F)), $mul(over, rise), "out");
_zkey(a, $add(t, $mul(3, F)), $mul(over, rise), "linear");
_zkey(a, $add(t, $mul(8, F)), 0.0, "smooth");
($1 = a, $ck($1.move, $1, [t, $mul(1.0, F), $D([["arms.raise", $g(P, "pop_arms")], ["arms.swing", 15.0], ["head.nod", (-8.0)]])], [["ease", "out"]]));
($2 = a, $ck($2.move, $2, [$add(t, $mul(3.0, F)), $mul(4.0, F), $D([["arms.raise", 0.0], ["arms.swing", 0.0], ["head.nod", 0.0]])], [["ease", "smooth"]]));
_face(a, $add(t, $mul(3, F)), "joy");
_face(a, $add(t, $mul(7, F)), "happy");
return $add(t, $mul(10, F));
 }, ["a", "t", "rise", "over", "scene"]);
});
$modulo("fall", ($M) => { let ALLG, F, P, SMOOTH, _fall, _fwd, _impact, _in, _legs, _loop_layer, _out, _right, _soft_key, _st, anim, cancel, collapse_sit, death_drop, fall_back, get_up, hit_react, math, os, rigid, sys, trip_fall;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get ALLG() { return ALLG; }, set ALLG(v) { ALLG = v; }, get F() { return F; }, set F(v) { F = v; }, get P() { return P; }, set P(v) { P = v; }, get SMOOTH() { return SMOOTH; }, set SMOOTH(v) { SMOOTH = v; }, get _fall() { return _fall; }, set _fall(v) { _fall = v; }, get _fwd() { return _fwd; }, set _fwd(v) { _fwd = v; }, get _impact() { return _impact; }, set _impact(v) { _impact = v; }, get _in() { return _in; }, set _in(v) { _in = v; }, get _legs() { return _legs; }, set _legs(v) { _legs = v; }, get _loop_layer() { return _loop_layer; }, set _loop_layer(v) { _loop_layer = v; }, get _out() { return _out; }, set _out(v) { _out = v; }, get _right() { return _right; }, set _right(v) { _right = v; }, get _soft_key() { return _soft_key; }, set _soft_key(v) { _soft_key = v; }, get _st() { return _st; }, set _st(v) { _st = v; }, get anim() { return anim; }, set anim(v) { anim = v; }, get cancel() { return cancel; }, set cancel(v) { cancel = v; }, get collapse_sit() { return collapse_sit; }, set collapse_sit(v) { collapse_sit = v; }, get death_drop() { return death_drop; }, set death_drop(v) { death_drop = v; }, get fall_back() { return fall_back; }, set fall_back(v) { fall_back = v; }, get get_up() { return get_up; }, set get_up(v) { get_up = v; }, get hit_react() { return hit_react; }, set hit_react(v) { hit_react = v; }, get math() { return math; }, set math(v) { math = v; }, get os() { return os; }, set os(v) { os = v; }, get rigid() { return rigid; }, set rigid(v) { rigid = v; }, get sys() { return sys; }, set sys(v) { sys = v; }, get trip_fall() { return trip_fall; }, set trip_fall(v) { trip_fall = v; }, }));
math = $imp("math");
os = $imp("os");
sys = $imp("sys");
anim = $imp("anim");
F = (1 / 30.0);
ALLG = ["root", "torso", "head", "arms", "legs"];
P = $D([["fall_lean", 20.0], ["fall_lean_fr", 3.0], ["fall_drop_fr", 2.0], ["fall_rebound", 2.0], ["legs_up", [(-74.0), (-64.0)]], ["legs_hang_fr", 5.0], ["legs_flop_fr", 2.0], ["legs_gap_fr", 1.0], ["legs_thud_fr", 1.25], ["legs_rest", (-8.0)], ["lie_arms", [[(-4.0), (-2.0)], [118.0, 104.0]]], ["slump_fr", 2.5], ["slump_z", (-0.2)], ["slump_pitch", 22.0], ["slump_nod", 32.0], ["drop_fr", 1.5], ["drop_pow", 2.5], ["death_rebound", 4.0], ["death_twist", (-20.0)], ["hit_recoil", [(-18.0), (-24.0), (-14.0)]], ["hit_head", [(-38.0), (-32.0), (-22.0)]], ["hit_hunch", 20.0], ["hit_hunch_rest", 14.0], ["hit_shove", 0.45], ["hit_kick", 35.0], ["hit_plant", (-13.0)], ["stagger", [[11, 7.0, 17.0], [16, (-5.0), 12.0], [21, 3.0, 15.0], [26, 0.0, 14.0]]], ["heave_deg", 1.5], ["heave_fr", 4.0], ["hurt", 2.0], ["sit_drop_fr", 1.5], ["sit_fold", 30.0], ["sit_back", (-9.0)], ["sit_rest", 6.0], ["sit_head", 40.0], ["sit_head_over", (-14.0)], ["sit_squash", (-0.15)], ["sit_bounce", 0.22], ["sway_deg", 4.5], ["sway_period_fr", 22.0], ["push_pitch", 60.0], ["push_arms", 62.0], ["stand_hop", 0.3], ["stand_spring", "pop"]]);
_out = $f((p) => { return $f((u) => { return (1.0 - Math.pow((1.0 - u), p));
 }, ["u"]);
 }, ["p"]);
_in = $f((p) => { return $f((u) => { return Math.pow(u, p);
 }, ["u"]);
 }, ["p"]);
SMOOTH = "smooth";
_st = $f((a) => { let st, $1; st = $m.get($b.vars(a), "_fallst");
if ((st == null)) { $1 = $D([["soft", []], ["loops", []]]); st = $1; a._fallst = $1;
$m.append(a.layers, _loop_layer);
}
return st;
 }, ["a"]);
rigid = $f((a, t0, t1) => { a.nospring(ALLG, t0, t1);
 }, ["a", "t0", "t1"]);
_soft_key = (($d0) => $f((a, t, pose, ease = $d0) => { let c, st, v, $1, $2; st = _st(a);
for ($1 of $it($m.items(anim._expand(pose)))) { $2 = $un($1, 2); c = $2[0]; v = $2[1]; $g(a.ch, c).key(t, v, ease);
$m.append($g(st, "soft"), [c, t]);
}
 }, ["a", "t", "pose", "ease"]))(SMOOTH);
cancel = $f((a, t) => { let c, ch, keep, kt, lp, st, v, $1, $2, $3; st = _st(a);
keep = [];
for ($1 of $it($g(st, "soft"))) { $2 = $un($1, 2); c = $2[0]; kt = $2[1]; if (($cmp(kt, (t + 1e-06)) > 0)) { ch = $g(a.ch, c);
v = ch.sample(t);
ch.keys = (($x) => { const $r = []; let k, $1; for ($1 of $it($x)) { k = $1; if (!($b.abs($sub($g(k, 0), kt)) > 1e-06)) continue; $r.push(k); } return $r; })(ch.keys);
ch.key(t, v, SMOOTH);
} else { $m.append(keep, [c, kt]);
}
}
$s(st, "soft", keep);
for ($3 of $it($g(st, "loops"))) { lp = $3; if ((($cmp($g(lp, "t0"), t) <= 0) && ($cmp(t, $g(lp, "t1")) < 0))) { $s(lp, "t1", $add(t, $mul(4, F)));
}
}
 }, ["a", "t"]);
_loop_layer = $f((actor, t) => { let c, d, env, lp, out, ph, s, sh, u, v, $1, $2, $3; out = $D([]);
for ($1 of $it($g(actor._fallst, "loops"))) { lp = $1; if (!(($cmp($g(lp, "t0"), t) <= 0) && ($cmp(t, $g(lp, "t1")) <= 0))) { continue;
}
u = $sub(t, $g(lp, "t0"));
env = $b.min(1.0, (u / $mul(6, F)), $b.max(0.0, ($sub($g(lp, "t1"), t) / $mul(4, F))));
if (($g(lp, "kind") === "sway")) { ph = ($mul($mul(2, math.pi), u) / $mul($g(P, "sway_period_fr"), F));
s = math.sin(ph);
sh = math.sin((ph - ($mul($mul(2, math.pi), 1.5) / $g(P, "sway_period_fr"))));
d = $D([["torso.roll", $mul($mul($g(P, "sway_deg"), env), math.copysign(Math.pow($b.abs(s), 0.6), s))], ["head.tilt", $mul($mul((-2.5), env), math.copysign(Math.pow($b.abs(sh), 0.6), sh))], ["torso.pitch", $mul($mul(1.2, env), math.sin(($mul(ph, 0.73) + 0.8)))], ["head.nod", $mul($mul(1.5, env), math.sin(($mul(ph, 0.73) + 0.2)))]]);
} else { ph = (($mul($mul(2, math.pi), u) / $mul($g(P, "heave_fr"), F)) + (math.pi / 4));
d = $D([["torso.pitch", $mul($mul($g(P, "heave_deg"), env), math.sin(ph))], ["head.nod", $mul($mul($mul(0.8, $g(P, "heave_deg")), env), math.sin((ph - 1.6)))]]);
}
for ($2 of $it($m.items(d))) { $3 = $un($2, 2); c = $3[0]; v = $3[1]; $s(out, c, $add($m.get(out, c, 0.0), v));
}
}
return out;
 }, ["actor", "t"]);
_fwd = $f((a, t) => { let y; y = math.radians(a.value("root.yaw", t));
return [(-math.sin(y)), math.cos(y)];
 }, ["a", "t"]);
_right = $f((a, t) => { let y; y = math.radians(a.value("root.yaw", t));
return [math.cos(y), math.sin(y)];
 }, ["a", "t"]);
_impact = $f((scene, a, t, along, beside = 2.2, n = 4, burst = 1.6) => { let fx, fy, rx, ry, s, x, y, $1, $2, $3, $4, $5; if ((scene == null)) { return null;
}
$1 = $un(_fwd(a, t), 2); fx = $1[0]; fy = $1[1];
$2 = $un(_right(a, t), 2); rx = $2[0]; ry = $2[1];
x = $add(a.value("root.x", t), $mul(fx, along));
y = $add(a.value("root.y", t), $mul(fy, along));
if ($T(burst)) { ($3 = scene, $ck($3.effect, $3, [t, "impact"], [["pos", [x, y, 0.6]], ["radius", burst], ["n", 7], ["style", "burst"], ["frames", 2]]));
}
for ($4 of $it([(-1), 1])) { s = $4; ($5 = scene, $ck($5.effect, $5, [t, "dust"], [["pos", [$add(x, $mul($mul(rx, beside), s)), $add(y, $mul($mul(ry, beside), s)), 0.0]], ["n", n], ["size", 0.35], ["spread", 1.0], ["dur", 0.1]]));
}
 }, ["scene", "a", "t", "along", "beside", "n", "burst"]);
_fall = $f((a, t, d, scene, slip) => { let ch, end, fl, l_up, lean_t, leg, r_up, ra, rb, sw, t0, th, thud, ti, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10; cancel(a, t);
a.set_pivot(t, 3.0);
lean_t = $mul($g(P, "fall_lean_fr"), F);
ti = $add($add(t, lean_t), $mul($g(P, "fall_drop_fr"), F));
a.face(t, ((d > 0) ? "scream" : "shock"));
if ($T(slip)) { a.move(t, $mul(1.5, F), $D([["lleg.swing", 55], ["rleg.swing", 45]]), _out(2));
a.move($add(t, $mul(0.5, F)), $sub($sub(ti, t), $mul(0.5, F)), $D([["torso.pitch", (-90.0)]]), _in(2.5));
} else { a.move(t, lean_t, $D([["torso.pitch", $mul($g(P, "fall_lean"), d)]]), "linear");
a.move($add(t, lean_t), $sub($sub(ti, t), lean_t), $D([["torso.pitch", $mul(90.0, d)]]), _in(2));
}
rb = $g(P, "fall_rebound");
a.key($add(ti, F), $D([["torso.pitch", $mul((90.0 - rb), d)]]), _out(2));
a.key($add(ti, $mul(2, F)), $D([["torso.pitch", $mul(90.0, d)]]), _in(2));
if ((d > 0)) { a.move(t, $mul(1.5, F), $D([["arms.swing", 75], ["arms.raise", 40]]), _out(2));
$1 = $un($g(P, "lie_arms"), 2); sw = $1[0]; ra = $1[1];
} else { a.move(t, $mul(1.5, F), $D([["arms.swing", [120, 100]], ["arms.raise", [55, 45]]]), _out(2));
$2 = [0.0, 0.0]; $3 = [110.0, 96.0]; sw = $2; ra = $3;
}
a.move($add(t, $mul(1.5, F)), $sub($sub(ti, t), $mul(2.5, F)), $D([["arms.swing", sw], ["arms.raise", ra]]), _in(1.5));
a.move(t, $mul(2, F), $D([["head.nod", $mul((-30.0), d)], ["head.tilt", 6]]), _out(2));
a.move($sub(ti, F), F, $D([["head.nod", 0], ["head.tilt", 0]]), _in(2));
a.key($add(ti, F), $D([["head.nod", $mul((-5.0), d)]]), _out(2));
a.key($add(ti, $mul(2, F)), $D([["head.nod", 0]]), _in(2));
$4 = $un($g(P, "legs_up"), 2); l_up = $4[0]; r_up = $4[1];
if ($T(slip)) { a.move($add(t, $mul(1.5, F)), $sub($sub(ti, t), $mul(1.5, F)), $D([["lleg.swing", (-l_up)], ["rleg.swing", (-r_up)]]), _out(1.5));
} else { a.move($sub(ti, F), F, $D([["lleg.swing", $mul(l_up, d)], ["rleg.swing", $mul(r_up, d)]]), _out(2));
}
th = $add(ti, $mul($g(P, "legs_hang_fr"), F));
a.key(th, $D([["lleg.swing", $mul((l_up + 5), d)], ["rleg.swing", $mul((r_up + 4), d)]]), SMOOTH);
a.move($add(ti, F), $sub($sub(th, ti), F), $D([["legs.raise", 6]]), SMOOTH);
$5 = $mul($g(P, "legs_flop_fr"), F); $6 = $mul($g(P, "legs_thud_fr"), F); fl = $5; thud = $6;
for ($7 of $it([["lleg", th], ["rleg", $add(th, $mul($g(P, "legs_gap_fr"), F))]])) { $8 = $un($7, 2); leg = $8[0]; t0 = $8[1]; ch = $g(a.ch, $add(leg, ".swing"));
ch.key(t0, ch.sample(t0), SMOOTH);
ch.key($add(t0, fl), 0.0, _in(2));
ch.key($add($add(t0, fl), thud), 0.0, "linear");
ch.key($add($add($add(t0, fl), thud), $mul(1.75, F)), $mul($g(P, "legs_rest"), d), _out(2));
($9 = a, $ck($9.event, $9, [$add(t0, fl), "flop"], [["leg", leg]]));
}
a.face($add(ti, $mul(3, F)), ((d > 0) ? "pain" : "dizzy"));
($10 = a, $ck($10.event, $10, [ti, "impact"], [["what", "body"], ["direction", d]]));
end = $add($add($add($add(th, $mul($g(P, "legs_gap_fr"), F)), fl), thud), $mul(1.75, F));
rigid(a, t, $add(end, $mul(2, F)));
_impact(scene, a, ti, $mul(3.0, d));
return end;
 }, ["a", "t", "d", "scene", "slip"]);
trip_fall = $f((a, t, direction = 1, scene = null) => { return $ck(_fall, null, [a, t, ((direction >= 0) ? 1 : (-1)), scene], [["slip", false]]);
 }, ["a", "t", "direction", "scene"]);
fall_back = $f((a, t, scene = null) => { return $ck(_fall, null, [a, t, (-1), scene], [["slip", true]]);
 }, ["a", "t", "scene"]);
death_drop = $f((a, t, scene = null, still = null) => { let end, rb, s1, tc, yaw, $1; cancel(a, t);
a.set_pivot(t, 3.0);
s1 = $add(t, $mul($g(P, "slump_fr"), F));
tc = $add(s1, $mul($g(P, "drop_fr"), F));
a.face(t, "pain");
a.move(t, $sub(s1, t), $D([["root.z", $g(P, "slump_z")], ["torso.pitch", $g(P, "slump_pitch")], ["torso.roll", 10], ["legs.swing", 12]]), _out(2));
a.move($sub(t, F), $sub(s1, t), $D([["head.nod", $g(P, "slump_nod")], ["head.tilt", 12]]), _out(2));
a.move($sub(t, F), $sub(s1, t), $D([["rarm.raise", 50], ["rarm.swing", 30], ["larm.raise", 8]]), _out(2));
yaw = a.value("root.yaw", s1);
a.move(s1, $sub(tc, s1), $D([["torso.pitch", 90], ["torso.roll", 0], ["root.z", 0], ["legs.swing", 0], ["legs.raise", 4], ["root.yaw", $add(yaw, $g(P, "death_twist"))]]), _out($g(P, "drop_pow")));
a.move($sub(s1, F), $sub(tc, s1), $D([["head.nod", (-4)], ["head.tilt", 0], ["arms.swing", [(-3), (-2)]], ["arms.raise", [14, 18]]]), _out($g(P, "drop_pow")));
a.key(tc, $D([["head.nod", 0]]), _in(2));
rb = $g(P, "death_rebound");
a.key($add(tc, F), $D([["torso.pitch", (90 - rb)]]), _out(2));
a.key($add(tc, $mul(2, F)), $D([["torso.pitch", 90]]), _in(2));
a.face(tc, "dizzy");
end = $add(tc, $mul(2, F));
($1 = a, $ck($1.event, $1, [tc, "impact"], [["what", "body"], ["direction", 1]]));
a.event(end, "dead");
rigid(a, t, ((still == null) ? 1000000000.0 : $add(end, still)));
_impact(scene, a, tc, 3.0);
return end;
 }, ["a", "t", "scene", "still"]);
_legs = $f((pitch, roll, wl, wr, sl = 0.0, sr = 0.0) => { return $D([["lleg.swing", $add(pitch, sl)], ["rleg.swing", $add(pitch, sr)], ["lleg.raise", $sub(wl, roll)], ["rleg.raise", $add(wr, roll)]]);
 }, ["pitch", "roll", "wl", "wr", "sl", "sr"]);
hit_react = $f((a, t, side = 1, scene = null, hurt = null) => { let c, far, fr, hh, hit, hl, hn, hold, hr, ht, legch, pitch, pose, prev, rest, roll, rp, rr, rt, rx, ry, s, sl, sr, wl, wr, wsplit, x, y, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18; cancel(a, t);
a.set_pivot(t, 1.0);
s = ((side >= 0) ? 1 : (-1));
c = t;
a.face(c, "pain");
($1 = a, $ck($1.event, $1, [c, "hit"], [["side", s]]));
$2 = $un($g(P, "hit_recoil"), 3); rp = $2[0]; rr = $2[1]; rt = $2[2];
$3 = $mul(rr, s); $4 = $mul(rt, s); rr = $3; rt = $4;
wsplit = $f((planted, kicked) => { return ((s > 0) ? [planted, kicked] : [kicked, planted]);
 }, ["planted", "kicked"]);
legch = ["lleg.swing", "rleg.swing", "lleg.raise", "rleg.raise"];
a.hold($add(c, $mul(0.5, F)), $add(["torso.pitch", "torso.roll", "torso.twist", "root.z"], legch));
pose = $D([["torso.pitch", rp], ["torso.roll", rr], ["torso.twist", rt], ["root.z", (-0.2)]]);
$m.update(pose, _legs(rp, rr, ...$it(wsplit($g(P, "hit_plant"), $g(P, "hit_kick")))));
a.key($add(c, $mul(2.5, F)), pose, _out(2));
$5 = $g(P, "hit_hunch"); $6 = $g(P, "hit_hunch_rest"); hh = $5; hr = $6;
pose = $D([["torso.pitch", hh], ["torso.roll", $mul(4, s)], ["torso.twist", $mul(4, s)], ["root.z", (-0.1)]]);
$7 = $un(wsplit((-6), 4), 2); wl = $7[0]; wr = $7[1];
$8 = $un(((s > 0) ? [(-4), 12] : [12, (-4)]), 2); sl = $8[0]; sr = $8[1];
$m.update(pose, _legs(hh, $mul(4, s), wl, wr, sl, sr));
a.key($add(c, $mul(5, F)), pose, SMOOTH);
$9 = $un(wsplit((-4), 6), 2); wl = $9[0]; wr = $9[1];
$10 = $un(((s > 0) ? [(-3), 8] : [8, (-3)]), 2); sl = $10[0]; sr = $10[1];
rest = $D([["torso.pitch", hr], ["torso.roll", $mul(3, s)], ["torso.twist", $mul(2, s)], ["root.z", (-0.08)]]);
$m.update(rest, _legs(hr, $mul(3, s), wl, wr, sl, sr));
a.key($add(c, $mul(8, F)), rest, SMOOTH);
$11 = $un(_right(a, c), 2); rx = $11[0]; ry = $11[1];
$12 = a.value("root.x", c); $13 = a.value("root.y", c); x = $12; y = $13;
a.key($add(c, $mul(0.5, F)), $D([["root.x", x], ["root.y", y]]), SMOOTH);
a.key($add(c, $mul(2, F)), $D([["root.x", $sub(x, $mul($mul(rx, s), $g(P, "hit_shove")))], ["root.y", $sub(y, $mul($mul(ry, s), $g(P, "hit_shove")))]]), _out(2));
$14 = $un($g(P, "hit_head"), 3); hn = $14[0]; ht = $14[1]; hl = $14[2];
a.hold(c, ["head.nod", "head.turn", "head.tilt"]);
a.key($add(c, $mul(1.5, F)), $D([["head.nod", hn], ["head.turn", $mul(ht, s)], ["head.tilt", $mul(hl, s)]]), _out(2));
a.key($add(c, $mul(2.5, F)), $D([["head.nod", (hn + 4)], ["head.turn", $mul($mul(ht, s), 0.95)], ["head.tilt", $mul($mul(hl, s), 0.95)]]), SMOOTH);
a.key($add(c, $mul(4.5, F)), $D([["head.nod", 18], ["head.turn", $mul((-8), s)], ["head.tilt", $mul(6, s)]]), SMOOTH);
a.key($add(c, $mul(7.5, F)), $D([["head.nod", 14], ["head.turn", $mul((-6), s)], ["head.tilt", $mul(4, s)]]), SMOOTH);
$15 = $un(((s > 0) ? ["rarm", "larm"] : ["larm", "rarm"]), 2); hit = $15[0]; far = $15[1];
a.hold(c, (($x) => { const $r = []; let ch, g, $1, $2; for ($1 of $it($x)) { g = $1;for ($2 of $it(["swing", "raise", "twist"])) { ch = $2; $r.push($add($add(g, "."), ch)); } } return $r; })(["larm", "rarm"]));
a.key($add(c, $mul(1, F)), $D([[$add(hit, ".swing"), (-70)], [$add(hit, ".raise"), 70], [$add(far, ".swing"), 15], [$add(far, ".raise"), 45]]), _out(2));
a.key($add(c, $mul(1.5, F)), $D([[$add(hit, ".swing"), (-72)], [$add(hit, ".raise"), 72], [$add(far, ".swing"), 18], [$add(far, ".raise"), 48]]), SMOOTH);
a.key($add(c, $mul(4, F)), $D([["arms.swing", 122], ["arms.raise", (-30)]]), SMOOTH);
a.key($add(c, $mul(5, F)), $D([["arms.swing", 128], ["arms.raise", (-34)]]), SMOOTH);
a.key($add(c, $mul(7, F)), $D([["arms.swing", 122], ["arms.raise", (-30)]]), SMOOTH);
rigid(a, c, $add(c, $mul(10, F)));
prev = 8;
for ($16 of $it($g(P, "stagger"))) { $17 = $un($16, 3); fr = $17[0]; roll = $17[1]; pitch = $17[2]; hold = $D([...$ent(rest), ...[]]);
$m.update(hold, (($x) => { const $r = $D(); let k, $1; for ($1 of $it($x)) { k = $1; $r.set(k, a.value(k, $add(c, $mul(prev, F)))); } return $r; })($add($b.list(rest), ["head.tilt"])));
_soft_key(a, $add(c, $mul((prev + 1), F)), hold);
pose = $D([...$ent(rest), ...[]]);
$m.update(pose, $D([["torso.pitch", pitch], ["torso.roll", $mul(roll, s)]]));
$18 = $un(wsplit((-4), 6), 2); wl = $18[0]; wr = $18[1];
$m.update(pose, _legs(pitch, $mul(roll, s), wl, wr, ...$it(((s > 0) ? [(-3), 8] : [8, (-3)]))));
$s(pose, "head.tilt", $sub($mul(4, s), $mul($mul(0.6, roll), s)));
_soft_key(a, $add(c, $mul(fr, F)), pose);
prev = fr;
}
hurt = ((hurt == null) ? $g(P, "hurt") : hurt);
if ((hurt > 0)) { $m.append($g(_st(a), "loops"), $D([["kind", "heave"], ["t0", $add(c, $mul(8, F))], ["t1", $add($add(c, $mul(8, F)), hurt)]]));
}
return $add(c, $mul(9, F));
 }, ["a", "t", "side", "scene", "hurt"]);
collapse_sit = $f((a, t, idle = 1.5, scene = null) => { let end, legs, pose, sb, sf, sk, sr, st, tc, $1, $2, $3, $4, $5; cancel(a, t);
a.set_pivot(t, 1.0);
st = _st(a);
tc = $add(t, $mul($g(P, "sit_drop_fr"), F));
a.face(t, "cry");
$1 = (-6.0); $2 = $g(P, "sit_fold"); $3 = $g(P, "sit_back"); $4 = $g(P, "sit_rest"); sb = $1; sf = $2; sk = $3; sr = $4;
legs = $f((p) => { return $D([["lleg.swing", ((90 + p) - 1)], ["rleg.swing", ((90 + p) + 1)]]);
 }, ["p"]);
pose = $D([["torso.pitch", sb], ["legs.raise", 22], ["root.z", 0]]);
$m.update(pose, legs(sb));
a.move(t, $sub(tc, t), pose, _out(1.5));
pose = $D([["torso.pitch", sf], ["root.z", $g(P, "sit_squash")]]);
$m.update(pose, legs(sf));
a.move(tc, $mul(1.5, F), pose, _out(2));
pose = $D([["torso.pitch", sk], ["root.z", $g(P, "sit_bounce")]]);
$m.update(pose, legs(sk));
a.key($add(tc, $mul(3.5, F)), pose, SMOOTH);
pose = $D([["torso.pitch", sr], ["root.z", 0]]);
$m.update(pose, legs(sr));
a.key($add(tc, $mul(7, F)), pose, SMOOTH);
a.move($sub(t, F), F, $D([["head.nod", (-8)]]), _out(2));
a.move($sub(tc, $mul(0.5, F)), $mul(1.5, F), $D([["head.nod", $g(P, "sit_head")]]), _out(2));
a.key($add(tc, $mul(2.5, F)), $D([["head.nod", $g(P, "sit_head_over")]]), SMOOTH);
a.key($add(tc, $mul(5.5, F)), $D([["head.nod", 4]]), SMOOTH);
a.move($sub(t, F), $mul(1.5, F), $D([["arms.swing", 25], ["arms.raise", 32]]), _out(2));
a.move($sub(tc, $mul(0.5, F)), $mul(1.5, F), $D([["arms.swing", 18], ["arms.raise", 14]]), _out(2));
a.key($add(tc, $mul(2, F)), $D([["arms.swing", 24], ["arms.raise", 10]]), SMOOTH);
a.key($add(tc, $mul(4.5, F)), $D([["arms.swing", 14], ["arms.raise", 18]]), SMOOTH);
end = $add(tc, $mul(7.5, F));
rigid(a, t, $add(end, F));
a.event(tc, "sit");
($5 = a, $ck($5.event, $5, [tc, "impact"], [["what", "butt"]]));
if (($T(idle) && (idle > 0))) { $m.append($g(st, "loops"), $D([["kind", "sway"], ["t0", end], ["t1", $add(end, idle)]]));
}
$ck(_impact, null, [scene, a, tc, 0.0], [["beside", 1.6], ["n", 3], ["burst", null]]);
return end;
 }, ["a", "t", "idle", "scene"]);
get_up = $f((a, t, scene = null) => { let end, ls, p, pop_up, settle, tt, zero, $1, $2, $3, $4; cancel(a, t);
p = a.value("torso.pitch", t);
ls = $mul(0.5, $add(a.value("lleg.swing", t), a.value("rleg.swing", t)));
zero = $D([["torso.pitch", 0], ["torso.roll", 0], ["torso.twist", 0], ["head.nod", 0], ["head.turn", 0], ["head.tilt", 0], ["arms.swing", 0], ["arms.raise", 0], ["arms.twist", 0], ["legs.swing", 0], ["legs.raise", 0], ["legs.twist", 0]]);
a.hold(t);
pop_up = $f((tt) => { let prev; prev = a._spec_at("torso.pitch", tt);
a.spring_at(tt, "torso", $g(P, "stand_spring"));
a.spring_at($add(tt, $mul(14, F)), "torso", prev);
a.hold(tt);
a.move(tt, $mul(2, F), zero, SMOOTH);
a.move(tt, $mul(1.5, F), $D([["root.z", $g(P, "stand_hop")]]), _out(2));
a.key($add(tt, $mul(4, F)), $D([["root.z", 0]]), SMOOTH);
a.face(tt, "neutral");
return [$add(tt, $mul(2, F)), $add(tt, $mul(14, F))];
 }, ["tt"]);
if ((p > 45)) { a.face(t, "pain");
a.move(t, $mul(3, F), $D([["torso.pitch", $g(P, "push_pitch")], ["arms.swing", $g(P, "push_arms")], ["arms.raise", 14], ["head.nod", (-25)], ["legs.swing", 0], ["legs.raise", 4]]), _out(2));
rigid(a, t, $add(t, $mul(4, F)));
$1 = $un(pop_up($add(t, $mul(4, F))), 2); end = $1[0]; settle = $1[1];
} else { if (((p < (-45)) || (ls > 45))) { tt = t;
if ((p < (-45))) { a.face(t, "pain");
a.move(t, $mul(3, F), $D([["torso.pitch", (-30)], ["legs.swing", 60], ["legs.raise", 6], ["arms.swing", (-30)], ["arms.raise", 12], ["head.nod", 18]]), _out(2));
rigid(a, t, $add(t, $mul(5, F)));
tt = $add(t, $mul(5, F));
}
a.hold(tt);
a.move(tt, $mul(3, F), $D([["torso.pitch", 30], ["legs.swing", 30], ["legs.raise", 4], ["root.z", (-0.5)], ["arms.swing", 45], ["arms.raise", 10], ["head.nod", (-10)], ["torso.roll", 0]]), _out(2));
rigid(a, tt, $add(tt, $mul(4, F)));
$2 = $un(pop_up($add(tt, $mul(4, F))), 2); end = $2[0]; settle = $2[1];
} else { $s(zero, "root.z", 0);
a.move(t, $mul(3, F), zero, SMOOTH);
a.face($add(t, $mul(3, F)), "neutral");
$3 = $add(t, $mul(3, F)); $4 = $add(t, $mul(10, F)); end = $3; settle = $4;
}
}
a.event(end, "up");
a.set_pivot(settle, 0.0);
return end;
 }, ["a", "t", "scene"]);
});
$modulo("sit", ($M) => { let F, P, _base_of, _base_raw, _blend, _fwd, _hip_z, _layer_window, _leg_bottoms, _lowest_body, _lowest_raw, _raw_pose, _smooth, _stand_pop, _v, anim, attitude, hold, math, os, pin_base, pin_sit, planted_legs, sit, sit_idle, stand_up, sys, turn, use_hip_pivot;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get F() { return F; }, set F(v) { F = v; }, get P() { return P; }, set P(v) { P = v; }, get _base_of() { return _base_of; }, set _base_of(v) { _base_of = v; }, get _base_raw() { return _base_raw; }, set _base_raw(v) { _base_raw = v; }, get _blend() { return _blend; }, set _blend(v) { _blend = v; }, get _fwd() { return _fwd; }, set _fwd(v) { _fwd = v; }, get _hip_z() { return _hip_z; }, set _hip_z(v) { _hip_z = v; }, get _layer_window() { return _layer_window; }, set _layer_window(v) { _layer_window = v; }, get _leg_bottoms() { return _leg_bottoms; }, set _leg_bottoms(v) { _leg_bottoms = v; }, get _lowest_body() { return _lowest_body; }, set _lowest_body(v) { _lowest_body = v; }, get _lowest_raw() { return _lowest_raw; }, set _lowest_raw(v) { _lowest_raw = v; }, get _raw_pose() { return _raw_pose; }, set _raw_pose(v) { _raw_pose = v; }, get _smooth() { return _smooth; }, set _smooth(v) { _smooth = v; }, get _stand_pop() { return _stand_pop; }, set _stand_pop(v) { _stand_pop = v; }, get _v() { return _v; }, set _v(v) { _v = v; }, get anim() { return anim; }, set anim(v) { anim = v; }, get attitude() { return attitude; }, set attitude(v) { attitude = v; }, get hold() { return hold; }, set hold(v) { hold = v; }, get math() { return math; }, set math(v) { math = v; }, get os() { return os; }, set os(v) { os = v; }, get pin_base() { return pin_base; }, set pin_base(v) { pin_base = v; }, get pin_sit() { return pin_sit; }, set pin_sit(v) { pin_sit = v; }, get planted_legs() { return planted_legs; }, set planted_legs(v) { planted_legs = v; }, get sit() { return sit; }, set sit(v) { sit = v; }, get sit_idle() { return sit_idle; }, set sit_idle(v) { sit_idle = v; }, get stand_up() { return stand_up; }, set stand_up(v) { stand_up = v; }, get sys() { return sys; }, set sys(v) { sys = v; }, get turn() { return turn; }, set turn(v) { turn = v; }, get use_hip_pivot() { return use_hip_pivot; }, set use_hip_pivot(v) { use_hip_pivot = v; }, }));
math = $imp("math");
os = $imp("os");
sys = $imp("sys");
anim = $imp("anim");
F = (1 / 30.0);
P = $D([["turn_fr_180", 3.0], ["turn_dip_z", 0.35], ["turn_head_tilt", 22.0], ["turn_pitch", 6.0], ["turn_settle_fr", 1.0], ["antic_fr", 2.0], ["antic_hold_fr", 1.0], ["antic_pitch", 22.0], ["antic_arms", 28.0], ["drop_fr", 2.0], ["leg_stagger_fr", 0.75], ["drop_roll", 8.0], ["sit_back", 1.2], ["hop_fr", 3.0], ["hop", 0.3], ["leg_splay", 32.0], ["sit_pitch", 8.0], ["land_pitch", 10.0], ["impact_pitch", 36.0], ["unfold_over", (-1.0)], ["sit_arms_raise", 38.0], ["sit_arms_swing", 14.0], ["arms_fling", 22.0], ["head_rest", 9.0], ["head_whip", 42.0], ["rebound_fr", 1.5], ["head_over", 10.0], ["bump", 0.04], ["box_w", 2.6], ["box_d", 1.8], ["box_color", "#8a5a3c"], ["box_front", 0.6], ["up_antic_fr", 3.0], ["up_antic_hold_fr", 1.0], ["up_antic_pitch", 36.0], ["up_antic_arms", 45.0], ["up_legs_fr", 4.0], ["up_legs_end", (-8.0)], ["up_fr", 5.0], ["up_over", (-2.5)], ["up_box_slide", 0.6], ["up_settle_fr", 6.0], ["pop_fr", 3.0], ["pop_hop", 0.22], ["sway_roll", 5.0], ["sway_half_fr", [9.0, 13.0]], ["sway_sharp", 1.6], ["sway_head", 0.3], ["sway_head_lag_fr", 2.0], ["sway_arm_lag_fr", 1.5], ["sway_ramp_fr", 6.0], ["alive_deg", 1.5], ["alive_drift_seated", 0.03], ["alive_period_fr", [47.0, 71.0, 89.0]], ["alive_ramp_fr", 4.0], ["att_fr", 2.5], ["att_head", 0.1], ["att_stance", 5.0], ["att_relax_max", 0.0], ["att_arms_out", 6.0]]);
_v = $f((a, c, t) => { return a.value(c, t);
 }, ["a", "c", "t"]);
_fwd = $f((yaw) => { let r; r = math.radians(yaw);
return [(-math.sin(r)), math.cos(r)];
 }, ["yaw"]);
use_hip_pivot = $f((a) => { if (!$T($g(a.ch, "root.pivot").keys)) { $g(a.ch, "root.pivot").key(0.0, 1.0, "linear");
}
 }, ["a"]);
_leg_bottoms = $f((pose) => { let M, T, cen, eul, half, low, name, out, p, piv, pw, sx, sy, sz, v, $1, $2, $3, $4, $5; p = (($x) => { const $r = $D(); let c, $1; for ($1 of $it($x)) { c = $1; $r.set(c, 0.0); } return $r; })(anim.ALL);
$m.update(p, pose);
eul = anim.joint_eulers(p);
T = anim._euler($g(eul, "Torso"));
out = [];
for ($1 of $it(["Left Leg", "Right Leg"])) { name = $1; $2 = $un($g(anim.PARTS, name), 3); piv = $2[0]; half = $2[1]; cen = $2[2];
M = anim._mm(T, anim.joint_matrix(name, $g(eul, name)));
pw = anim._mv(T, piv);
low = 1000000000.0;
for ($3 of $it([(-1), 1])) { sx = $3; for ($4 of $it([(-1), 1])) { sy = $4; for ($5 of $it([(-1), 1])) { sz = $5; v = [$add($g(cen, 0), $mul(sx, $g(half, 0))), $add($g(cen, 1), $mul(sy, $g(half, 1))), $add($g(cen, 2), $mul(sz, $g(half, 2)))];
low = $b.min(low, $add($g(anim._mv(M, v), 2), $g(pw, 2)));
}
}
}
$m.append(out, low);
}
return out;
 }, ["pose"]);
planted_legs = $f((roll) => { let base, best, bl, br, gap, hi_leg, k, pose, q, s, $1; s = $g(P, "att_stance");
base = $D([["torso.roll", roll], ["lleg.raise", $sub(s, roll)], ["rleg.raise", $add(s, roll)], ["lleg.swing", 0.0], ["rleg.swing", 0.0]]);
if (($b.abs(roll) < 0.2)) { return (($x) => { const $r = $D(); let c, $1; for ($1 of $it($x)) { c = $1; $r.set(c, $g(base, c)); } return $r; })(["lleg.raise", "rleg.raise", "lleg.swing", "rleg.swing"]);
}
hi_leg = ((roll > 0) ? "lleg" : "rleg");
pose = $f((k) => { let q; q = $D([...$ent(base), ...[]]);
$s(q, $add(hi_leg, ".swing"), k);
$s(q, $add(hi_leg, ".raise"), $add($g(base, $add(hi_leg, ".raise")), k));
return q;
 }, ["k"]);
best = [1000000000.0, 0.0];
k = 0.0;
while (($cmp(k, ($g(P, "att_relax_max") + 1e-06)) <= 0)) { $1 = $un(_leg_bottoms(pose(k)), 2); bl = $1[0]; br = $1[1];
gap = ((hi_leg === "lleg") ? $sub(bl, br) : $sub(br, bl));
if ((gap <= 0.0)) { best = [0.0, k];
break;
}
if (($cmp(gap, $g(best, 0)) < 0)) { best = [gap, k];
}
k = (k + 0.5);
}
q = pose($g(best, 1));
return (($x) => { const $r = $D(); let c, $1; for ($1 of $it($x)) { c = $1; $r.set(c, $g(q, c)); } return $r; })(["lleg.raise", "rleg.raise", "lleg.swing", "rleg.swing"]);
 }, ["roll"]);
_lowest_body = $f((p) => { let M, T, cen, eul, half, low, name, piv, pw, sx, sy, sz, v, $1, $2, $3, $4, $5; eul = anim.joint_eulers(p);
T = anim._euler($g(eul, "Torso"));
low = $b.min((($x) => { const $r = []; let sx, sy, sz, $1, $2, $3; for ($1 of $it($x)) { sx = $1;for ($2 of $it([(-0.5), 0.5])) { sy = $2;for ($3 of $it([(-1), 1])) { sz = $3; $r.push($g(anim._mv(T, [sx, sy, sz]), 2)); } } } return $r; })([(-1), 1]));
for ($1 of $it(["Left Leg", "Right Leg"])) { name = $1; $2 = $un($g(anim.PARTS, name), 3); piv = $2[0]; half = $2[1]; cen = $2[2];
M = anim._mm(T, anim.joint_matrix(name, $g(eul, name)));
pw = anim._mv(T, piv);
for ($3 of $it([(-1), 1])) { sx = $3; for ($4 of $it([(-1), 1])) { sy = $4; for ($5 of $it([(-1), 1])) { sz = $5; v = [$add($g(cen, 0), $mul(sx, $g(half, 0))), $add($g(cen, 1), $mul(sy, $g(half, 1))), $add($g(cen, 2), $mul(sz, $g(half, 2)))];
low = $b.min(low, $add($g(anim._mv(M, v), 2), $g(pw, 2)));
}
}
}
}
return $add(low, anim.TORSO_H);
 }, ["p"]);
_hip_z = $f((p) => { let T; T = anim._euler($g(anim.joint_eulers(p), "Torso"));
return $add($g(anim._mv(T, [0, 0, (-1)]), 2), anim.TORSO_H);
 }, ["p"]);
_layer_window = $f((t0, t1, ramp) => { let env; env = $f((t) => { let u; if ((($cmp(t, t0) <= 0) || ($cmp(t, t1) >= 0))) { return 0.0;
}
u = $b.min(($sub(t, t0) / ramp), ($sub(t1, t) / ramp), 1.0);
return (0.5 - (0.5 * math.cos($mul(math.pi, u))));
 }, ["t"]);
return env;
 }, ["t0", "t1", "ramp"]);
_raw_pose = $f((actor, t) => { return (($x) => { const $r = $D(); let c, $1; for ($1 of $it($x)) { c = $1; $r.set(c, actor._raw(c, t)); } return $r; })(anim.ALL);
 }, ["actor", "t"]);
_base_of = $f((p) => { let g; g = $b.max(0.0, $b.min(1.0, $g(p, "root.ground")));
return $sub($g(p, "root.z"), $mul(g, anim.lowest_point(anim.joint_eulers(p))));
 }, ["p"]);
_base_raw = $f((actor, t) => { return _base_of(_raw_pose(actor, t));
 }, ["actor", "t"]);
_lowest_raw = $f((actor, t) => { return anim.lowest_point(anim.joint_eulers(_raw_pose(actor, t)));
 }, ["actor", "t"]);
pin_base = $f((a, t0, t1, path) => { let _pin, cache, ends; cache = $D([]);
ends = $f((actor) => { let key; key = $b.id(actor._sim);
if (!$in(key, cache)) { $m.clear(cache);
$s(cache, key, [_base_raw(actor, t0), _base_raw(actor, t1)]);
}
return $g(cache, key);
 }, ["actor"]);
_pin = a.layer($f((actor, t) => { let b0, b1, $1; if ((($cmp(t, t0) <= 0) || ($cmp(t, t1) >= 0))) { return $D([]);
}
$1 = $un(ends(actor), 2); b0 = $1[0]; b1 = $1[1];
return $D([["root.z", $sub(path(t, b0, b1), _base_raw(actor, t))]]);
 }, ["actor", "t"]));
return t1;
 }, ["a", "t0", "t1", "path"]);
pin_sit = $f((a, t0, t1, legs_world, base_path) => { let _pin, cache, ends; cache = $D([]);
ends = $f((actor) => { let key, p0, p1, w0, w1, $1, $2; key = $b.id(actor._sim);
if (!$in(key, cache)) { $m.clear(cache);
$1 = _raw_pose(actor, t0); $2 = _raw_pose(actor, t1); p0 = $1; p1 = $2;
w0 = (($x) => { const $r = $D(); let g, $1; for ($1 of $it($x)) { g = $1; $r.set(g, $sub($g(p0, $add(g, ".swing")), $g(p0, "torso.pitch"))); } return $r; })(["lleg", "rleg"]);
w1 = (($x) => { const $r = $D(); let g, $1; for ($1 of $it($x)) { g = $1; $r.set(g, $sub($g(p1, $add(g, ".swing")), $g(p1, "torso.pitch"))); } return $r; })(["lleg", "rleg"]);
$s(cache, key, [w0, w1, _base_of(p0), _base_of(p1)]);
}
return $g(cache, key);
 }, ["actor"]);
_pin = a.layer($f((actor, t) => { let b, b0, b1, cur, floor, g, low, out, p, tot, w0, w1, $1, $2; if ((($cmp(t, t0) <= 0) || ($cmp(t, t1) >= 0))) { return $D([]);
}
$1 = $un(ends(actor), 4); w0 = $1[0]; w1 = $1[1]; b0 = $1[2]; b1 = $1[3];
p = _raw_pose(actor, t);
out = $D([]);
for ($2 of $it(["lleg", "rleg"])) { g = $2; tot = $add(legs_world(g, t, $g(w0, g), $g(w1, g)), $g(p, "torso.pitch"));
$s(out, $add(g, ".swing"), $sub(tot, $g(p, $add(g, ".swing"))));
$s(p, $add(g, ".swing"), tot);
}
low = anim.lowest_point(anim.joint_eulers(p));
floor = (-low);
cur = $sub($g(p, "root.z"), low);
b = base_path(t, b0, b1, floor, p);
if ((b != null)) { $s(out, "root.z", $sub(b, cur));
}
return out;
 }, ["actor", "t"]));
return t1;
 }, ["a", "t0", "t1", "legs_world", "base_path"]);
_blend = $f((t, ta, tb, va, vb, ease = null) => { let u; if (($cmp(t, ta) <= 0)) { return va;
}
if (($cmp(t, tb) >= 0)) { return vb;
}
u = ($sub(t, ta) / $sub(tb, ta));
u = ($T(ease) ? ease(u) : u);
return $add(va, $mul($sub(vb, va), u));
 }, ["t", "ta", "tb", "va", "vb", "ease"]);
_smooth = $f((u) => { return (0.5 - (0.5 * math.cos($mul(math.pi, u))));
 }, ["u"]);
turn = $f((a, t, yaw) => { let d, dur, h, tp, y0, z0, $1, $2, $3, $4; use_hip_pivot(a);
y0 = _v(a, "root.yaw", t);
d = ($mod(($sub(yaw, y0) + 180), 360) - 180);
if (($b.abs(d) < 1)) { return t;
}
dur = $mul($b.max(1.5, ($mul($g(P, "turn_fr_180"), $b.abs(d)) / 180.0)), F);
h = $mul(dur, 0.5);
z0 = _v(a, "root.z", t);
tp = $g(P, "turn_pitch");
($1 = a, $ck($1.move, $1, [t, dur, $D([["root.yaw", $add(y0, d)]])], [["ease", "smooth"]]));
($2 = a, $ck($2.move, $2, [t, $mul(2, F), $D([["torso.roll", 0], ["head.tilt", 0], ["larm.raise", 0], ["rarm.raise", 0], ...$ent(planted_legs(0))])], [["ease", "smooth"]]));
($3 = a, $ck($3.move, $3, [t, h, $D([["root.z", $sub(z0, $g(P, "turn_dip_z"))], ["torso.pitch", tp], ["legs.swing", tp], ["head.tilt", $mul($g(P, "turn_head_tilt"), ((d > 0) ? 1 : (-1)))]])], [["ease", "out"]]));
($4 = a, $ck($4.move, $4, [$add(t, h), $add(h, F), $D([["root.z", z0], ["torso.pitch", 0], ["legs.swing", 0], ["head.tilt", 0]])], [["ease", "smooth"]]));
return $add(t, dur);
 }, ["a", "t", "yaw"]);
sit = $f((a, t, seat = null, scene = null, face = null) => { let ap, back, base_path, bump, c, d, dd, floor_sit, fx, fy, h, hop, hopping, ip, lag, legs_world, lp, sp, st, sx, sy, ta, te, tl, x0, y0, yaw, yaw0, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25, $26, $27, $28; use_hip_pivot(a);
seat = $D([...$ent(($T($1 = seat) ? $1 : $D([]))), ...[]]);
h = $b.float($m.get(seat, "h", 0.0));
yaw0 = _v(a, "root.yaw", t);
yaw = $m.get(seat, "yaw", yaw0);
if ($T(face)) { a.face($sub(t, F), face);
}
t = turn(a, t, yaw);
if (($b.abs(($mod(($sub(yaw, yaw0) + 180), 360) - 180)) >= 1)) { t = $iadd(t, $mul($g(P, "turn_settle_fr"), F));
}
$2 = $un(_fwd(yaw), 2); fx = $2[0]; fy = $2[1];
$3 = _v(a, "root.x", t); $4 = _v(a, "root.y", t); x0 = $3; y0 = $4;
back = ((h > 0.05) ? $g(P, "sit_back") : 0.0);
if (($in("x", seat) && $in("y", seat))) { $5 = $g(seat, "x"); $6 = $g(seat, "y"); sx = $5; sy = $6;
} else { $7 = $sub(x0, $mul(fx, back)); $8 = $sub(y0, $mul(fy, back)); sx = $7; sy = $8;
}
if (((scene != null) && (h > 0.05) && $T($m.get(seat, "box", true)))) { d = $g(P, "box_d");
c = ($g(P, "box_front") - (d / 2));
$m.append(scene.props, $D([["kind", "box"], ["pos", [$add(sx, $mul(fx, c)), $add(sy, $mul(fy, c)), 0.0]], ["size", (($b.abs(fx) < 0.5) ? [$g(P, "box_w"), d, h] : [d, $g(P, "box_w"), h])], ["color", $m.get(seat, "color", $g(P, "box_color"))]]));
}
hopping = ((h + 1.5) >= 2.8);
floor_sit = (h < 0.05);
$9 = $g(P, "antic_pitch"); $10 = $g(P, "sit_pitch"); $11 = $g(P, "land_pitch"); $12 = $g(P, "impact_pitch"); ap = $9; sp = $10; lp = $11; ip = $12;
st = $mul($g(P, "leg_stagger_fr"), F);
dd = $mul(($T(hopping) ? $g(P, "hop_fr") : $g(P, "drop_fr")), F);
($13 = a, $ck($13.move, $13, [t, $mul($g(P, "antic_fr"), F), $D([["torso.pitch", ap], ["legs.swing", ap], ["arms.swing", $g(P, "antic_arms")], ["arms.raise", 4], ["head.nod", (-8)]])], [["ease", "smooth"]]));
ta = $add(t, $mul($add($g(P, "antic_fr"), $g(P, "antic_hold_fr")), F));
tl = $add($add(ta, st), dd);
($14 = a, $ck($14.move, $14, [ta, dd, $D([["root.x", sx], ["root.y", sy]])], [["ease", ($T(hopping) ? "in" : "out")]]));
($15 = a, $ck($15.move, $15, [ta, $sub(tl, ta), $D([["torso.pitch", lp], ["arms.swing", ($g(P, "sit_arms_swing") + 10)], ["head.tilt", 0], ["torso.roll", (-$g(P, "drop_roll"))], ["arms.raise", ($g(P, "sit_arms_raise") + 8)], ["legs.twist", (-$g(P, "leg_splay"))], ["legs.raise", 0], ["legs.swing", (90 + sp)]])], [["ease", "smooth"]]));
($16 = a, $ck($16.move, $16, [ta, dd, $D([["root.z", h]])], [["ease", "in"]]));
($17 = a, $ck($17.move, $17, [tl, $mul(2.5, F), $D([["torso.roll", 0]])], [["ease", "smooth"]]));
a.nospring("torso.pitch", $sub(tl, $mul(0.5, F)), $add(tl, $mul(8, F)));
($18 = a, $ck($18.move, $18, [tl, F, $D([["torso.pitch", ip]])], [["ease", "out"]]));
($19 = a, $ck($19.move, $19, [$add(tl, F), $mul(2.5, F), $D([["torso.pitch", $g(P, "unfold_over")]])], [["ease", "smooth"]]));
($20 = a, $ck($20.move, $20, [$add(tl, $mul(3.5, F)), $mul(2.0, F), $D([["torso.pitch", (sp + 1.5)]])], [["ease", "smooth"]]));
($21 = a, $ck($21.move, $21, [$add(tl, $mul(5.5, F)), $mul(1.5, F), $D([["torso.pitch", sp]])], [["ease", "smooth"]]));
lag = $m.get(a.lag, "head", 0.0);
a.nospring("head.nod", $sub(tl, $mul(0.5, F)), $add($add(tl, lag), $mul(0.5, F)));
($22 = a, $ck($22.move, $22, [$sub(tl, $mul(1.5, F)), $mul(1.5, F), $D([["head.nod", $g(P, "head_whip")]])], [["ease", "in"]]));
($23 = a, $ck($23.move, $23, [$sub($add(tl, F), lag), $mul($g(P, "rebound_fr"), F), $D([["head.nod", $sub($g(P, "head_rest"), $g(P, "head_over"))]])], [["ease", "smooth"]]));
($24 = a, $ck($24.move, $24, [$add($sub($add(tl, F), lag), $mul($g(P, "rebound_fr"), F)), $mul(2, F), $D([["head.nod", $g(P, "head_rest")]])], [["ease", "smooth"]]));
($25 = a, $ck($25.move, $25, [tl, F, $D([["arms.raise", $add($g(P, "sit_arms_raise"), $g(P, "arms_fling"))], ["arms.swing", $g(P, "sit_arms_swing")]])], [["ease", "out"]]));
($26 = a, $ck($26.move, $26, [$add(tl, F), $mul(3, F), $D([["arms.raise", $g(P, "sit_arms_raise")]])], [["ease", "smooth"]]));
te = $add(tl, $mul(9, F));
legs_world = $f((g, tt, w0, w1) => { let s0, u; s0 = $add(ta, ((g === "rleg") ? st : 0.0));
if (($cmp(tt, s0) < 0)) { return w0;
}
if (($cmp(tt, $add(s0, dd)) < 0)) { u = ($sub(tt, s0) / dd);
return $add(w0, $mul((90.0 - w0), Math.pow(u, 1.5)));
}
return _blend(tt, $sub(te, $mul(3, F)), te, 90.0, w1);
 }, ["g", "tt", "w0", "w1"]);
$27 = $g(P, "hop"); $28 = $g(P, "bump"); hop = $27; bump = $28;
base_path = $f((tt, b0, b1, floor, pose) => { let apex, k, off, q, u, v, w, wl, wr, wv, $1; if (($cmp(tt, ta) < 0)) { return null;
}
if (($cmp(tt, tl) < 0)) { if ($T(floor_sit)) { q = $D([...$ent(pose), ...[]]);
wl = $sub($g(pose, "lleg.swing"), $g(pose, "torso.pitch"));
wr = $sub($g(pose, "rleg.swing"), $g(pose, "torso.pitch"));
wv = $add($mul(0.65, $b.max(wl, wr)), $mul(0.35, $b.min(wl, wr)));
$1 = $add(wv, $g(pose, "torso.pitch")); $s(q, "lleg.swing", $1); $s(q, "rleg.swing", $1);
return (-anim.lowest_point(anim.joint_eulers(q)));
}
u = ($sub(tt, ta) / $sub(tl, ta));
if (!$T(hopping)) { return $b.max($add(b0, $mul($mul($sub(b1, b0), u), u)), floor);
}
apex = $add($b.max(b0, b1), hop);
k = 0.55;
if (($cmp(u, k) < 0)) { w = (u / k);
return $add(b0, $mul($sub(apex, b0), (1 - Math.pow((1 - w), 2))));
}
w = ($sub(u, k) / (1 - k));
return $b.max($add(apex, $mul($mul($sub(b1, apex), w), w)), floor);
}
v = ($sub(tt, tl) / F);
off = (((1.5 < v) && (v < 4.5)) ? $mul(bump, math.sin(($mul(math.pi, (v - 1.5)) / 3.0))) : 0.0);
if ($T(floor_sit)) { return $add(floor, off);
}
return $b.max($add($sub(h, _lowest_body(pose)), off), floor);
 }, ["tt", "b0", "b1", "floor", "pose"]);
pin_sit(a, t, te, legs_world, base_path);
return te;
 }, ["a", "t", "seat", "scene", "face"]);
stand_up = $f((a, t, kind = "unroll", forward = null, face = null) => { let ap, back_shift, base_path, da, dl, du, fwd, fx, fy, h, legs_world, on_box, te, tg, tp, wl, x0, xs, y0, yaw, ys, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12; use_hip_pivot(a);
if ($T(face)) { a.face($sub(t, F), face);
}
if ((kind === "pop")) { return _stand_pop(a, t, forward);
}
h = _v(a, "root.z", t);
yaw = _v(a, "root.yaw", t);
$1 = $un(_fwd(yaw), 2); fx = $1[0]; fy = $1[1];
on_box = (h > 0.05);
fwd = ((forward == null) ? ($T(on_box) ? $g(P, "sit_back") : 0.0) : forward);
ap = $g(P, "up_antic_pitch");
da = $mul($g(P, "up_antic_fr"), F);
($2 = a, $ck($2.move, $2, [t, da, $D([["torso.pitch", ap], ["legs.swing", (90 + ap)], ["arms.swing", $g(P, "up_antic_arms")], ["arms.raise", 10], ["head.nod", (-10)]])], [["ease", "smooth"]]));
tp = $add($add(t, da), $mul($g(P, "up_antic_hold_fr"), F));
tg = $sub(tp, F);
dl = $mul($g(P, "up_legs_fr"), F);
du = $mul($g(P, "up_fr"), F);
$3 = _v(a, "root.x", tp); $4 = _v(a, "root.y", tp); x0 = $3; y0 = $4;
($5 = a, $ck($5.move, $5, [tp, du, $D([["torso.pitch", $g(P, "up_over")], ["torso.roll", 0], ["arms.swing", 0], ["arms.raise", 0], ["head.nod", 0], ["head.tilt", 0]])], [["ease", "smooth"]]));
($6 = a, $ck($6.move, $6, [$add(tp, du), $mul(2, F), $D([["torso.pitch", 0]])], [["ease", "smooth"]]));
($7 = a, $ck($7.move, $7, [tg, dl, $D([["legs.swing", 0], ["legs.twist", 0], ["legs.raise", 0]])], [["ease", "smooth"]]));
if ($T(fwd)) { ($8 = a, $ck($8.move, $8, [tg, $mul(du, $g(P, "up_box_slide")), $D([["root.x", $add(x0, $mul(fx, fwd))], ["root.y", $add(y0, $mul(fy, fwd))]])], [["ease", "out"]]));
}
($9 = a, $ck($9.move, $9, [tg, $mul(2, F), $D([["root.z", 0.0]])], [["ease", "smooth"]]));
te = $add($add(tp, du), $mul(6, F));
wl = $g(P, "up_legs_end");
back_shift = (2.0 * math.sin(math.radians(wl)));
$10 = $add(x0, $mul(fx, fwd)); $11 = $add(y0, $mul(fy, fwd)); xs = $10; ys = $11;
($12 = a, $ck($12.move, $12, [$add(tg, dl), $sub($sub(te, tg), dl), $D([["root.x", $add(xs, $mul(fx, back_shift))], ["root.y", $add(ys, $mul(fy, back_shift))]])], [["ease", "smooth"]]));
legs_world = $f((g, tt, w0, w1) => { if (($cmp(tt, tg) < 0)) { return w0;
}
if (($cmp(tt, $add(tg, dl)) < 0)) { return $add(w0, $mul($sub(wl, w0), _smooth(($sub(tt, tg) / dl))));
}
return _blend(tt, $add(tg, dl), te, wl, w1, _smooth);
 }, ["g", "tt", "w0", "w1"]);
base_path = $f((tt, b0, b1, floor, pose) => { if (($T(on_box) && ($cmp(tt, $add(tp, du)) < 0))) { return $b.max(floor, $sub((h + 0.5), _hip_z(pose)));
}
return floor;
 }, ["tt", "b0", "b1", "floor", "pose"]);
pin_sit(a, t, te, legs_world, base_path);
return $add($add(tp, du), $mul($g(P, "up_settle_fr"), F));
 }, ["a", "t", "kind", "forward", "face"]);
_stand_pop = $f((a, t, forward = null) => { let ap, da, du, fwd, fx, fy, h, hop, on_box, path, te, tp, x0, y0, yaw, $1, $2, $3, $4, $5, $6, $7; h = _v(a, "root.z", t);
yaw = _v(a, "root.yaw", t);
$1 = $un(_fwd(yaw), 2); fx = $1[0]; fy = $1[1];
on_box = (h > 0.05);
fwd = ((forward == null) ? ($T(on_box) ? $g(P, "sit_back") : 0.0) : forward);
ap = $g(P, "up_antic_pitch");
da = $mul($g(P, "up_antic_fr"), F);
($2 = a, $ck($2.move, $2, [t, da, $D([["torso.pitch", ap], ["legs.swing", (90 + ap)], ["arms.swing", $g(P, "up_antic_arms")], ["arms.raise", 6], ["head.nod", (-10)]])], [["ease", "smooth"]]));
tp = $add($add(t, da), $mul($g(P, "up_antic_hold_fr"), F));
du = $mul($g(P, "pop_fr"), F);
$3 = _v(a, "root.x", tp); $4 = _v(a, "root.y", tp); x0 = $3; y0 = $4;
($5 = a, $ck($5.move, $5, [tp, du, $D([["legs.swing", 0], ["legs.twist", 0], ["legs.raise", 0], ["torso.pitch", 0], ["torso.roll", 0], ["arms.swing", 0], ["arms.raise", 0], ["head.nod", 0], ["head.tilt", 0]])], [["ease", "smooth"]]));
($6 = a, $ck($6.move, $6, [tp, du, $D([["root.x", $add(x0, $mul(fx, fwd))], ["root.y", $add(y0, $mul(fy, fwd))]])], [["ease", "smooth"]]));
($7 = a, $ck($7.move, $7, [tp, du, $D([["root.z", 0.0]])], [["ease", "smooth"]]));
hop = $g(P, "pop_hop");
te = $add($add(tp, du), $mul(3, F));
path = $f((tt, b0, b1) => { let u, w; u = ($sub(tt, tp) / du);
if ((u < 1)) { return $add(b0, $mul($sub($add(b1, hop), b0), (1 - Math.pow((1 - u), 2))));
}
w = ($sub($sub(tt, tp), du) / $mul(3, F));
return $add(b1, $mul(hop, (1 - $mul(w, w))));
 }, ["tt", "b0", "b1"]);
pin_base(a, tp, te, path);
return $add($add(tp, du), $mul(6, F));
 }, ["a", "t", "forward"]);
sit_idle = $f((a, t0, t1) => { let A, _sway, al, env, h1, h2, hl, k, norm, wave, $1, $2, $3; use_hip_pivot(a);
$1 = $un((($x) => { const $r = []; let x, $1; for ($1 of $it($x)) { x = $1; $r.push($mul(x, F)); } return $r; })($g(P, "sway_half_fr")), 2); h1 = $1[0]; h2 = $1[1];
A = $g(P, "sway_roll");
k = $g(P, "sway_sharp");
env = _layer_window(t0, t1, $mul($g(P, "sway_ramp_fr"), F));
norm = ((k > 0) ? math.tanh(k) : 1.0);
wave = $f((t) => { let s, w; s = $mod($sub(t, t0), $add(h1, h2));
w = (($cmp(s, h1) < 0) ? math.sin(($mul(math.pi, s) / h1)) : (-math.sin(($mul(math.pi, $sub(s, h1)) / h2))));
return ((k > 0) ? (math.tanh($mul(k, w)) / norm) : w);
 }, ["t"]);
$2 = $mul($g(P, "sway_head_lag_fr"), F); $3 = $mul($g(P, "sway_arm_lag_fr"), F); hl = $2; al = $3;
_sway = a.layer($f((actor, t) => { let e, r, ra, rh; e = env(t);
if ((e <= 0)) { return $D([]);
}
r = $mul($mul(A, wave(t)), e);
rh = $mul($mul(A, wave($sub(t, hl))), env($sub(t, hl)));
ra = $mul($mul(A, wave($sub(t, al))), env($sub(t, al)));
return $D([["torso.roll", r], ["head.tilt", $mul((-$g(P, "sway_head")), rh)], ["arms.raise", [(-ra), ra]], ["head.nod", $mul((1.5 * $b.abs(wave(t))), e)]]);
 }, ["actor", "t"]));
return t1;
 }, ["a", "t0", "t1"]);
hold = $f((a, t0, t1, kind = "alive", roll = null) => { let D, Ts, X, _alive, env, n, ph, seated, seed; use_hip_pivot(a);
if ((roll != null)) { t0 = attitude(a, t0, roll);
}
a.hold(t0);
a.hold(t1);
if ((kind === "dead")) { return t1;
}
seated = (_v(a, "lleg.swing", t0) > 45);
env = _layer_window(t0, t1, $mul($g(P, "alive_ramp_fr"), F));
seed = ($b.sum((($x) => { const $r = []; let c, $1; for ($1 of $it($x)) { c = $1; $r.push($b.ord(c)); } return $r; })(a.name)) + $b.int($mul(t0, 30)));
ph = (($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($mul((($mod($mul($mul(seed, (i + 3)), 2654435761), 1000) / 1000.0) * 2), math.pi)); } return $r; })($b.range(8));
Ts = (($x) => { const $r = []; let p, $1; for ($1 of $it($x)) { p = $1; $r.push($mul(p, F)); } return $r; })($g(P, "alive_period_fr"));
D = $g(P, "alive_deg");
X = ($T(seated) ? $g(P, "alive_drift_seated") : 0.0);
n = $f((i, t) => { return ((0.6 * math.sin((($mul($mul(2, math.pi), t) / $g(Ts, $mod(i, 3))) + $g(ph, i)))) + (0.4 * math.sin((($mul($mul(2, math.pi), t) / $g(Ts, $mod((i + 1), 3))) + $g(ph, $mod((i + 4), 8))))));
 }, ["i", "t"]);
_alive = a.layer($f((actor, t) => { let e, out; e = env(t);
if ((e <= 0)) { return $D([]);
}
out = $D([["torso.roll", $mul($mul(D, n(0, t)), e)], ["head.tilt", $mul($mul(D, n(1, t)), e)], ["head.nod", $mul($mul($mul(D, 0.7), n(2, t)), e)], ["head.turn", $mul($mul(D, n(3, t)), e)], ["arms.swing", $mul($mul(D, n(4, t)), e)]]);
if ($T(X)) { $s(out, "root.x", $mul($mul(X, n(5, t)), e));
$s(out, "root.y", $mul($mul($mul(X, 0.5), n(6, t)), e));
}
return out;
 }, ["actor", "t"]));
return t1;
 }, ["a", "t0", "t1", "kind", "roll"]);
attitude = $f((a, t, roll = 10.0, face = null) => { let bl, br, d, legs, o, sink, $1, $2; use_hip_pivot(a);
if ($T(face)) { a.face($sub(t, F), face);
}
legs = planted_legs(roll);
o = $g(P, "att_arms_out");
d = $mul($g(P, "att_fr"), F);
$1 = $un(_leg_bottoms($D([...$ent(legs), ...[...$ent($D([["torso.roll", roll]]))]])), 2); bl = $1[0]; br = $1[1];
sink = (0.5 * $b.abs($sub(bl, br)));
($2 = a, $ck($2.move, $2, [t, d, $D([["root.z", (-sink)], ["torso.roll", roll], ["head.tilt", $mul(roll, $g(P, "att_head"))], ...$ent(legs), ["larm.raise", $sub(o, roll)], ["rarm.raise", $add(o, roll)]])], [["ease", "smooth"]]));
return $add($add(t, d), $mul(6, F));
 }, ["a", "t", "roll", "face"]);
});
$modulo("act", ($M) => { let F, P, POSES, UPPER, _drop, _elev, _full, _key, _legs_comp, _local_angle, _trap, _wave_layer, anim, lift, look, loop, math, nod, os, overhead, point, pose, shock, slap, slap_contact, sys, wave, weight, $1;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get F() { return F; }, set F(v) { F = v; }, get P() { return P; }, set P(v) { P = v; }, get POSES() { return POSES; }, set POSES(v) { POSES = v; }, get UPPER() { return UPPER; }, set UPPER(v) { UPPER = v; }, get _drop() { return _drop; }, set _drop(v) { _drop = v; }, get _elev() { return _elev; }, set _elev(v) { _elev = v; }, get _full() { return _full; }, set _full(v) { _full = v; }, get _key() { return _key; }, set _key(v) { _key = v; }, get _legs_comp() { return _legs_comp; }, set _legs_comp(v) { _legs_comp = v; }, get _local_angle() { return _local_angle; }, set _local_angle(v) { _local_angle = v; }, get _trap() { return _trap; }, set _trap(v) { _trap = v; }, get _wave_layer() { return _wave_layer; }, set _wave_layer(v) { _wave_layer = v; }, get anim() { return anim; }, set anim(v) { anim = v; }, get lift() { return lift; }, set lift(v) { lift = v; }, get look() { return look; }, set look(v) { look = v; }, get loop() { return loop; }, set loop(v) { loop = v; }, get math() { return math; }, set math(v) { math = v; }, get nod() { return nod; }, set nod(v) { nod = v; }, get os() { return os; }, set os(v) { os = v; }, get overhead() { return overhead; }, set overhead(v) { overhead = v; }, get point() { return point; }, set point(v) { point = v; }, get pose() { return pose; }, set pose(v) { pose = v; }, get shock() { return shock; }, set shock(v) { shock = v; }, get slap() { return slap; }, set slap(v) { slap = v; }, get slap_contact() { return slap_contact; }, set slap_contact(v) { slap_contact = v; }, get sys() { return sys; }, set sys(v) { sys = v; }, get wave() { return wave; }, set wave(v) { wave = v; }, get weight() { return weight; }, set weight(v) { weight = v; }, }));
math = $imp("math");
os = $imp("os");
sys = $imp("sys");
anim = $imp("anim");
F = (1 / 30.0);
P = $D([["travel_fr", 2.0], ["leg_comp", 1.0], ["face_lead_fr", 1.0], ["arm2_lag_fr", 0.5], ["switch_dip", 0.09], ["dip_down_fr", 1.0], ["dip_up_fr", 2.0], ["dip_delay_fr", 0.5], ["gravity_k", 0.25], ["gravity_tail_fr", 3.0], ["point_fr", 1.5], ["point_over", 0.15], ["point_hold_fr", 1.0], ["point_sink_fr", 5.0], ["point_elev", 6.0], ["point_head_lag_fr", 1.5], ["angry_amp", 9.5], ["angry_period_fr", 10.5], ["angry_decay", 0.97], ["wave_period_fr", 8.0], ["wave_amp", 15.0], ["wave_out", 25.0], ["wave_fwd", 18.0], ["wave_twist", 6.0], ["shock_sink", (-0.28)], ["shock_antic_fr", 1.5], ["shock_up_fr", 2.5], ["shock_arm_lead_fr", 2.0], ["slap_wind_fr", 1.5], ["slap_hold_fr", 1.5], ["slap_fr", 1.0], ["slap_back", (-150.0)], ["slap_end", 28.0], ["slap_contact_fr", 3.2], ["slap_rise", 0.06], ["slap_crouch", (-0.4)], ["slap_elev", 104.0], ["slap_lunge", 26.0], ["slap_slide", 0.5], ["slap_follow_fr", 12.0], ["weight_dip", 0.12], ["lift_fr", 2.0], ["sag_fr", 6.5], ["scrub_period_fr", 8.0], ["swat_period_fr", 5.0], ["tantrum_period_fr", 11.0], ["loop_travel_fr", 2.0], ["nod_deg", 12.0], ["nod_down_fr", 2.0], ["nod_hold_fr", 3.0], ["nod_up_fr", 3.0]]);
UPPER = ["larm.swing", "larm.raise", "larm.twist", "rarm.swing", "rarm.raise", "rarm.twist", "torso.pitch", "torso.roll", "torso.twist", "head.nod", "head.turn", "head.tilt"];
POSES = $D([["neutral", $D([])], ["rest", $D([["arms.raise", [4, 4]]])], ["point", $D([["rarm.swing", 96], ["rarm.twist", (-40)], ["torso.twist", (-6)], ["torso.roll", 4], ["head.tilt", 8], ["head.turn", (-10)]])], ["both_arms_up", $D([["arms.swing", [168, 168]], ["arms.raise", [(-45), (-45)]], ["torso.pitch", (-5)], ["head.nod", (-10)]])], ["hands_on_head", $D([["arms.swing", [175, 175]], ["arms.raise", [10, 10]], ["head.nod", (-4)]])], ["hands_on_face", $D([["arms.swing", [140, 140]], ["arms.twist", [34, 34]], ["head.nod", 22], ["torso.pitch", 12]])], ["shrug", $D([["arms.raise", [43.6, 43.6]], ["arms.swing", [(-1.3), (-1.3)]], ["arms.twist", [(-26.9), (-26.9)]], ["head.tilt", 14], ["head.nod", (-4)]])], ["arms_crossed", $D([["arms.swing", [72, 80]], ["arms.twist", [62, 58]], ["head.tilt", (-6)], ["head.nod", (-5)], ["torso.roll", (-3)]])], ["hold_forward", $D([["arms.swing", [80, 80]], ["arms.twist", [10, 10]]])], ["scrub", $D([["arms.swing", [65, 85]], ["arms.twist", [40, 55]], ["head.nod", 4]])], ["headscrub", $D([["arms.swing", [162.2, 162.2]], ["arms.twist", [27.7, 27.7]], ["arms.raise", [9, 9]]])], ["cover", $D([["arms.swing", [100, 92]], ["arms.twist", [60, 55]], ["head.tilt", 22], ["head.nod", 10], ["torso.pitch", 8]])], ["hips", $D([["arms.raise", [26.2, 26.2]], ["arms.swing", [(-5.3), (-5.3)]], ["arms.twist", [22.7, 22.7]], ["torso.roll", 4], ["head.tilt", 6]])], ["facepalm", $D([["rarm.swing", 142], ["rarm.twist", 32], ["head.nod", 20], ["torso.pitch", 6]])], ["think", $D([["rarm.swing", 118], ["rarm.twist", 42], ["head.tilt", 12], ["head.turn", 8]])], ["flex_r", $D([["rarm.raise", (-42)], ["rarm.swing", 160], ["larm.raise", 84], ["larm.swing", 25], ["head.tilt", 12], ["head.turn", (-10)]])], ["flex_l", $D([["larm.raise", (-42)], ["larm.swing", 160], ["rarm.raise", 84], ["rarm.swing", 25], ["head.tilt", (-12)], ["head.turn", 10], ["torso.twist", 25]])], ["wave", $D([["rarm.raise", (-25)], ["rarm.swing", 162], ["head.tilt", 10]])]]);
$1 = $g(POSES, "both_arms_up"); $s(POSES, "ta-da", $1); $s(POSES, "tada", $1);
$s(POSES, "carry", $g(POSES, "hold_forward"));
_full = $f((name_or_dict) => { let out; if ($T($b.isinstance(name_or_dict, $b.str))) { out = (($x) => { const $r = $D(); let c, $1; for ($1 of $it($x)) { c = $1; $r.set(c, 0.0); } return $r; })(UPPER);
$m.update(out, anim._expand($g(POSES, name_or_dict)));
return out;
}
return anim._expand(name_or_dict);
 }, ["name_or_dict"]);
overhead = $f((out, fwd = 12.0) => { return [(180.0 - fwd), (-out)];
 }, ["out", "fwd"]);
_elev = $f((sw, ra) => { return ((-math.cos(math.radians(sw))) * math.cos(math.radians(ra)));
 }, ["sw", "ra"]);
_legs_comp = $f((body) => { let $1; if (($in("torso.pitch", body) && !$T($b.any((($x) => { const $r = []; let c, $1; for ($1 of $it($x)) { c = $1; $r.push($m.startswith(c, ["lleg", "rleg"])); } return $r; })(body))))) { $1 = $mul($g(body, "torso.pitch"), $g(P, "leg_comp")); $s(body, "lleg.swing", $1); $s(body, "rleg.swing", $1);
}
return body;
 }, ["body"]);
_key = $f((a, t, dur, pose, ease = "smooth") => { let $1; if ($T(pose)) { ($1 = a, $ck($1.move, $1, [t, dur, pose], [["ease", ease]]));
}
 }, ["a", "t", "dur", "pose", "ease"]);
_local_angle = $f((a, t, xy) => { let dx, dy, fx, fy, rx, ry, x, y, yaw, $1, $2, $3, $4, $5, $6, $7, $8; $1 = a.value("root.x", t); $2 = a.value("root.y", t); x = $1; y = $2;
yaw = math.radians(a.value("root.yaw", t));
$3 = (-math.sin(yaw)); $4 = math.cos(yaw); fx = $3; fy = $4;
$5 = math.cos(yaw); $6 = math.sin(yaw); rx = $5; ry = $6;
$7 = $sub($g(xy, 0), x); $8 = $sub($g(xy, 1), y); dx = $7; dy = $8;
return math.degrees(math.atan2($add($mul(dx, rx), $mul(dy, ry)), $add($mul(dx, fx), $mul(dy, fy))));
 }, ["a", "t", "xy"]);
weight = $f((a, t, depth = null, scene = null) => { let d, z0, $1, $2; d = ((depth == null) ? $g(P, "weight_dip") : depth);
z0 = $g(a.ch, "root.z").sample(t);
($1 = a, $ck($1.move, $1, [t, $mul($g(P, "dip_down_fr"), F), $D([["root.z", $sub(z0, d)]])], [["ease", "out"]]));
($2 = a, $ck($2.move, $2, [$add(t, $mul($g(P, "dip_down_fr"), F)), $mul($g(P, "dip_up_fr"), F), $D([["root.z", z0]])], [["ease", "smooth"]]));
return $add(t, $mul($add($g(P, "dip_down_fr"), $g(P, "dip_up_fr")), F));
 }, ["a", "t", "depth", "scene"]);
pose = $f((a, t, name_or_dict, dur = null, face = null, dip = null, scene = null) => { let arms, body, ch, de, e1, k, mid, opposite, ra0, ra1, side, st, sw0, sw1, tgt, $1, $2, $3, $4, $5, $6, $7, $8, $9; dur = ((dur == null) ? $mul($g(P, "travel_fr"), F) : dur);
if ($T(face)) { a.face(t, face);
t = $add(t, $mul($g(P, "face_lead_fr"), F));
}
tgt = _full(name_or_dict);
arms = $D([]);
for ($1 of $it(["larm", "rarm"])) { side = $1; ch = (($x) => { const $r = $D(); let c, v, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); c = $2[0]; v = $2[1]; if (!$T($m.startswith(c, side))) continue; $r.set(c, v); } return $r; })($m.items(tgt));
if (!$T(ch)) { continue;
}
$2 = $g(a.ch, $add(side, ".swing")).sample(t); $3 = $g(a.ch, $add(side, ".raise")).sample(t); sw0 = $2; ra0 = $3;
$4 = $m.get(ch, $add(side, ".swing"), sw0); $5 = $m.get(ch, $add(side, ".raise"), ra0); sw1 = $4; ra1 = $5;
$s(arms, side, [ch, $sub(_elev(sw1, ra1), _elev(sw0, ra0)), _elev(sw1, ra1)]);
}
opposite = ($T($6 = ($b.len(arms) === 2)) ? ($mul($g($g(arms, "larm"), 1), $g($g(arms, "rarm"), 1)) < (-0.04)) : $6);
for ($7 of $it($m.items(arms))) { $8 = $un($7, 2); side = $8[0]; $9 = $un($8[1], 3); ch = $9[0]; de = $9[1]; e1 = $9[2]; st = $add(t, (($T(opposite) && (de > 0)) ? $mul($g(P, "arm2_lag_fr"), F) : 0.0));
if (((e1 < (-0.85)) && (de < (-0.2)))) { k = $g(P, "gravity_k");
mid = (($x) => { const $r = $D(); let c, v, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); c = $2[0]; v = $2[1]; $r.set(c, $add($mul($g(a.ch, c).sample(st), k), $mul(v, (1 - k)))); } return $r; })($m.items(ch));
_key(a, st, dur, mid);
$ck(_key, null, [a, $add(st, dur), $mul($g(P, "gravity_tail_fr"), F), ch], [["ease", "out"]]);
} else { _key(a, st, dur, ch);
}
}
body = (($x) => { const $r = $D(); let c, v, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); c = $2[0]; v = $2[1]; if (!!$T($m.startswith(c, ["larm", "rarm"]))) continue; $r.set(c, v); } return $r; })($m.items(tgt));
_legs_comp(body);
_key(a, t, dur, body);
if (($T(dip) || ((dip == null) && $T(opposite)))) { weight(a, $add(t, $mul($g(P, "dip_delay_fr"), F)), ($in(dip, [null, true]) ? $g(P, "switch_dip") : dip));
}
return $add(t, dur);
 }, ["a", "t", "name_or_dict", "dur", "face", "dip", "scene"]);
_drop = $f((a, t, ch, dur = null) => { let k, mid, $1; dur = ((dur == null) ? $mul($g(P, "travel_fr"), F) : dur);
k = $g(P, "gravity_k");
mid = (($x) => { const $r = $D(); let c, v, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); c = $2[0]; v = $2[1]; $r.set(c, $add($mul($g(a.ch, c).sample(t), k), $mul(v, (1 - k)))); } return $r; })($m.items(ch));
a.move(t, dur, mid);
($1 = a, $ck($1.move, $1, [$add(t, dur), $mul($g(P, "gravity_tail_fr"), F), ch], [["ease", "out"]]));
return $add($add(t, dur), $mul($g(P, "gravity_tail_fr"), F));
 }, ["a", "t", "ch", "dur"]);
point = $f((a, t, at_xy = null, angry = false, side = null, hold = 1.0, face = null, scene = null) => { let amp, ang, arm, body, half, out, over, sgn, sgn_side, sw0, sw1, t_end, tb, tp, ts, tt, tw, $1, $2, $3, $4, $5, $6, $7, $8; ang = ((at_xy == null) ? 25.0 : _local_angle(a, t, at_xy));
if ((side == null)) { side = ((ang >= (-10)) ? "r" : "l");
}
arm = $add(side, "arm");
out = ((side === "r") ? ang : (-ang));
out = $b.max((-35.0), $b.min(115.0, out));
tw = (-out);
sw1 = (90 + $g(P, "point_elev"));
sw0 = $g(a.ch, $add(arm, ".swing")).sample(t);
over = $add(sw1, $mul($g(P, "point_over"), $sub(sw1, sw0)));
if (($T(face) || $T(angry))) { a.face($sub(t, F), ($T($1 = face) ? $1 : "angry"));
}
tp = $add(t, $mul($g(P, "point_fr"), F));
($2 = a, $ck($2.move, $2, [t, $mul($g(P, "point_fr"), F), $D([[$add(arm, ".swing"), over], [$add(arm, ".twist"), tw], [$add(arm, ".raise"), 0]])], [["ease", "in"]]));
a.hold($add(tp, $mul($g(P, "point_hold_fr"), F)), [$add(arm, ".swing")]);
ts = $add(tp, $mul($g(P, "point_hold_fr"), F));
t_end = $add(t, hold);
if (!$T(angry)) { ($3 = a, $ck($3.move, $3, [ts, $mul($g(P, "point_sink_fr"), F), $D([[$add(arm, ".swing"), sw1]])], [["ease", "out"]]));
} else { half = ($mul($g(P, "angry_period_fr"), F) / 2);
$4 = $g(P, "angry_amp"); $5 = (-1); $6 = ts; amp = $4; sgn = $5; tt = $6;
while (($cmp($add(tt, half), (t_end - 1e-06)) < 0)) { ($7 = a, $ck($7.move, $7, [tt, half, $D([[$add(arm, ".swing"), $add(sw1, $mul(sgn, amp))]])], [["ease", "smooth"]]));
amp = $mul(amp, $g(P, "angry_decay"));
tt = $iadd(tt, half);
sgn = (-sgn);
}
($8 = a, $ck($8.move, $8, [tt, $b.max(F, $sub(t_end, tt)), $D([[$add(arm, ".swing"), sw1]])], [["ease", "smooth"]]));
}
sgn_side = ((side === "r") ? 1 : (-1));
tb = $add(t, $mul($g(P, "point_head_lag_fr"), F));
body = $D([["torso.twist", $mul((-0.18), ang)], ["torso.roll", $mul(4, sgn_side)], ["head.turn", $mul((-0.3), ang)], ["head.tilt", $mul(14, sgn_side)]]);
if ($T(angry)) { $m.update(body, $D([["torso.pitch", 8], ["head.nod", 12]]));
}
a.move(tb, $mul(2, F), _legs_comp(body));
a.move($add(tb, $mul(3, F)), $mul(3, F), $D([["head.tilt", $mul(6, sgn_side)]]));
return t_end;
 }, ["a", "t", "at_xy", "angry", "side", "hold", "face", "scene"]);
wave = $f((a, t, side = "r", n = 2, face = "happy", scene = null) => { let arm, end, half, i, ra, sgn, sw, tt, $1, $2, $3; arm = $add(side, "arm");
if ($T(face)) { a.face(t, face);
}
t = $iadd(t, F);
$1 = $un(overhead($g(P, "wave_out"), $g(P, "wave_fwd")), 2); sw = $1[0]; ra = $1[1];
a.move(t, $mul(2, F), $D([[$add(arm, ".raise"), ra], [$add(arm, ".swing"), sw], [$add(arm, ".twist"), 0]]));
a.move($add(t, F), $mul(3, F), $D([["head.tilt", ((side === "r") ? 10 : (-10))], ["torso.roll", ((side === "r") ? (-3) : 3)]]));
tt = $add(t, $mul(4, F));
half = ($mul($g(P, "wave_period_fr"), F) / 2);
for ($2 of $it($b.range($mul(2, n)))) { i = $2; sgn = (($mod(i, 2) === 0) ? (-1) : 1);
($3 = a, $ck($3.move, $3, [tt, $mul($g(P, "loop_travel_fr"), F), $D([[$add(arm, ".raise"), $add(ra, $mul(sgn, $g(P, "wave_amp")))], [$add(arm, ".twist"), $mul((-sgn), $g(P, "wave_twist"))]])], [["ease", "smooth"]]));
tt = $iadd(tt, half);
}
a.move(tt, $mul(2, F), $D([[$add(arm, ".raise"), ra], [$add(arm, ".twist"), 0]]));
tt = $iadd(tt, $mul(3, F));
end = _drop(a, tt, $D([[$add(arm, ".raise"), 4], [$add(arm, ".swing"), 0], [$add(arm, ".twist"), 0]]));
a.move($add(tt, F), $mul(3, F), $D([["head.tilt", 0], ["torso.roll", 0]]));
return end;
 }, ["a", "t", "side", "n", "face", "scene"]);
shock = $f((a, t, face = "shock", scene = null) => { let t0, t1, ta, tarm, z0, $1, $2, $3, $4, $5; a.face(t, face);
z0 = $g(a.ch, "root.z").sample(t);
t0 = $sub(t, F);
ta = $mul($g(P, "shock_antic_fr"), F);
($1 = a, $ck($1.move, $1, [t0, ta, $D([["root.z", $add(z0, $g(P, "shock_sink"))], ["head.nod", 14], ["torso.pitch", 6], ["legs.swing", 6]])], [["ease", "out"]]));
tarm = $sub(t, $mul($g(P, "shock_arm_lead_fr"), F));
($2 = a, $ck($2.move, $2, [tarm, ta, $D([["arms.raise", [48, 48]], ["arms.swing", [14, 14]], ["arms.twist", [0, 0]]])], [["ease", "out"]]));
t1 = $add(t0, ta);
a.move($add(tarm, ta), $mul($g(P, "shock_up_fr"), F), _full("hands_on_head"));
($3 = a, $ck($3.move, $3, [t1, $mul(2, F), $D([["root.z", (z0 + 0.06)], ["torso.pitch", (-3)], ["legs.swing", (-3)]])], [["ease", "smooth"]]));
($4 = a, $ck($4.move, $4, [$add(t1, $mul(2, F)), $mul(2, F), $D([["root.z", (z0 - 0.18)]])], [["ease", "smooth"]]));
($5 = a, $ck($5.move, $5, [$add(t1, $mul(4, F)), $mul(2, F), $D([["root.z", z0], ["torso.pitch", 0], ["legs.swing", 0]])], [["ease", "smooth"]]));
return $add(t, $mul(8, F));
 }, ["a", "t", "face", "scene"]);
slap_contact = $f((t) => { return $add(t, $mul($add($add($g(P, "slap_wind_fr"), $g(P, "slap_hold_fr")), $g(P, "slap_contact_fr")), F));
 }, ["t"]);
slap = $f((a, t, side = "r", victim_xy = null, scene = null) => { let arm, back, d, dx, dy, k, lead, other, s, st, te, ts, tw, x0, y0, z0, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14; s = ((side === "r") ? 1 : (-1));
arm = $add(side, "arm");
a.face($sub(t, F), "angry");
tw = $mul($g(P, "slap_wind_fr"), F);
z0 = $g(a.ch, "root.z").sample(t);
($1 = a, $ck($1.move, $1, [t, tw, $D([[$add(arm, ".swing"), 92], [$add(arm, ".twist"), $g(P, "slap_back")], [$add(arm, ".raise"), 0]])], [["ease", "smooth"]]));
other = $add(((side === "r") ? "l" : "r"), "arm");
a.move(t, tw, $D([[$add(other, ".swing"), 47], [$add(other, ".raise"), 21], [$add(other, ".twist"), 19]]));
($2 = a, $ck($2.move, $2, [t, tw, $D([["torso.twist", $mul((-20), s)], ["torso.pitch", 10], ["root.z", $add(z0, $g(P, "slap_crouch"))], ["head.nod", 18], ["head.turn", $mul(10, s)], ["lleg.swing", 22], ["rleg.swing", (-2)], ["legs.raise", [8, 8]]])], [["ease", "out"]]));
ts = $add($add(t, tw), $mul($g(P, "slap_hold_fr"), F));
st = $mul($g(P, "slap_fr"), F);
($3 = a, $ck($3.move, $3, [ts, st, $D([[$add(arm, ".twist"), 5], [$add(arm, ".swing"), $g(P, "slap_elev")]])], [["ease", "in"]]));
($4 = a, $ck($4.move, $4, [$add(ts, st), $mul(2.5, F), $D([[$add(arm, ".twist"), $g(P, "slap_end")]])], [["ease", "out"]]));
a.move(ts, st, $D([[$add(other, ".swing"), (-20)], [$add(other, ".raise"), 15], [$add(other, ".twist"), 0]]));
$5 = $un(((side === "r") ? ["rleg", "lleg"] : ["lleg", "rleg"]), 2); lead = $5[0]; back = $5[1];
($6 = a, $ck($6.move, $6, [ts, st, $D([["torso.twist", $mul(22, s)], ["torso.pitch", $g(P, "slap_lunge")], ["head.nod", (-5)], ["head.turn", $mul((-8), s)], [$add(lead, ".swing"), ($g(P, "slap_lunge") + 25)], [$add(back, ".swing"), ($g(P, "slap_lunge") - 30)]])], [["ease", "in"]]));
if ((victim_xy != null)) { $7 = $g(a.ch, "root.x").sample(ts); $8 = $g(a.ch, "root.y").sample(ts); x0 = $7; y0 = $8;
$9 = $sub($g(victim_xy, 0), x0); $10 = $sub($g(victim_xy, 1), y0); dx = $9; dy = $10;
d = ($T($11 = math.hypot(dx, dy)) ? $11 : 1.0);
k = ($g(P, "slap_slide") / d);
($12 = a, $ck($12.move, $12, [$add(ts, F), $mul(2, F), $D([["root.x", $add(x0, $mul(dx, k))], ["root.y", $add(y0, $mul(dy, k))]])], [["ease", "out"]]));
}
te = $add($add(ts, st), F);
a.hold(te, ["torso.pitch"]);
($13 = a, $ck($13.move, $13, [te, $mul(4, F), $D([["root.z", $add(z0, $g(P, "slap_rise"))], ["torso.pitch", 3], [$add(lead, ".swing"), 25], [$add(back, ".swing"), (-25)], ["legs.raise", [4, 4]]])], [["ease", "smooth"]]));
($14 = a, $ck($14.move, $14, [$add(te, $mul(4, F)), $mul(3, F), $D([["root.z", z0], ["torso.twist", $mul(12, s)], ["head.nod", 0], ["head.turn", $mul((-15), s)]])], [["ease", "smooth"]]));
return $add($add(ts, st), $mul($g(P, "slap_follow_fr"), F));
 }, ["a", "t", "side", "victim_xy", "scene"]);
lift = $f((a, t, pose_name = "hold_forward", up = true, scene = null) => { let end, $1; if ($T(up)) { weight(a, t, $g(P, "weight_dip"));
end = $ck(pose, null, [a, t, pose_name], [["dur", $mul($g(P, "lift_fr"), F)], ["dip", false]]);
a.move($add(t, $mul(2, F)), $mul(1.5, F), $D([["head.nod", 10]]));
a.move($add(t, $mul(3.5, F)), $mul(3, F), $D([["head.nod", 0]]));
return end;
}
($1 = a, $ck($1.move, $1, [t, $mul($g(P, "sag_fr"), F), $D([["arms.swing", [0, 0]], ["arms.twist", [0, 0]], ["arms.raise", [0, 0]]])], [["ease", "smooth"]]));
weight(a, $add(t, $mul($mul($g(P, "sag_fr"), F), 0.6)), 0.06);
return $add(t, $mul($g(P, "sag_fr"), F));
 }, ["a", "t", "pose_name", "up", "scene"]);
nod = $f((a, t, deg = null, quick = false, scene = null) => { let d, dn, hd, n0, upf, $1, $2, $3; d = ((deg == null) ? $g(P, "nod_deg") : deg);
n0 = $g(a.ch, "head.nod").sample(t);
$1 = $un(($T(quick) ? [1.5, 1.0, 2.0] : [$g(P, "nod_down_fr"), $g(P, "nod_hold_fr"), $g(P, "nod_up_fr")]), 3); dn = $1[0]; hd = $1[1]; upf = $1[2];
($2 = a, $ck($2.move, $2, [t, $mul(dn, F), $D([["head.nod", $add(n0, d)]])], [["ease", "smooth"]]));
($3 = a, $ck($3.move, $3, [$add(t, $mul($add(dn, hd), F)), $mul(upf, F), $D([["head.nod", n0]])], [["ease", "smooth"]]));
return $add(t, $mul($add($add(dn, hd), upf), F));
 }, ["a", "t", "deg", "quick", "scene"]);
look = (($d0) => $f((a, t, turn = 0.0, nod = 0.0, tilt = null, dur = $d0, body = 0.25, scene = null) => { let pose_; pose_ = $D([["head.turn", turn], ["head.nod", nod]]);
if ((tilt != null)) { $s(pose_, "head.tilt", tilt);
}
a.move(t, dur, pose_);
if ($T(body)) { a.move($add(t, F), dur, $D([["torso.twist", $mul(body, turn)]]));
}
return $add(t, dur);
 }, ["a", "t", "turn", "nod", "tilt", "dur", "body", "scene"]))($mul(3, F));
_trap = $f((p, segs, bounce) => { let L, h, lvl, prev, q, tr, u, $1, $2; L = $b.sum((($x) => { const $r = []; let _, h, tr, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 3); _ = $2[0]; tr = $2[1]; h = $2[2]; $r.push($add(tr, h)); } return $r; })(segs));
p = $mod(p, L);
prev = $g($g(segs, (-1)), 0);
for ($1 of $it(segs)) { $2 = $un($1, 3); lvl = $2[0]; tr = $2[1]; h = $2[2]; if (($cmp(p, tr) < 0)) { u = (p / tr);
return $add(prev, $mul($sub(lvl, prev), $mul($mul(u, u), (3 - $mul(2, u)))));
}
p = $sub(p, tr);
if (($cmp(p, h) < 0)) { q = $b.min(p, 2.0);
return $sub(lvl, $mul($mul($sub(lvl, prev), bounce), math.sin(($mul(math.pi, q) / 2.0))));
}
p = $sub(p, h);
prev = lvl;
}
return $g($g(segs, (-1)), 0);
 }, ["p", "segs", "bounce"]);
_wave_layer = $f((a, t0, t1, segs, chans, bounce = 0.15, ramp_fr = 2.0) => { let fn, ramp; ramp = $mul(ramp_fr, F);
fn = $f((actor, t) => { let amp, c, e, out, ph, $1, $2, $3; if ((($cmp(t, t0) <= 0) || ($cmp(t, t1) >= 0))) { return $D([]);
}
e = $b.min(1.0, ($sub(t, t0) / ramp), ($sub(t1, t) / ramp));
e = $mul($mul(e, e), (3 - $mul(2, e)));
out = $D([]);
for ($1 of $it($m.items(chans))) { $2 = $un($1, 2); c = $2[0]; $3 = $un($2[1], 2); amp = $3[0]; ph = $3[1]; $s(out, c, $mul($mul(amp, e), _trap((($sub(t, t0) / F) - ph), segs, bounce)));
}
return out;
 }, ["actor", "t"]);
a.layer(fn);
 }, ["a", "t0", "t1", "segs", "chans", "bounce", "ramp_fr"]);
loop = $f((a, t0, t1, kind = "scrub", scene = null) => { let base, ch, half, i, leg, per, s, segs, tt, $1, $2, $3, $4, $5, $6; if ($in(kind, ["scrub", "headscrub"])) { $ck(pose, null, [a, t0, kind], [["dip", false]]);
segs = [[1.0, 2.0, 2.0], [(-1.0), 2.0, 2.0]];
if ((kind === "scrub")) { ch = $D([["larm.swing", [18, 0]], ["rarm.swing", [(-18), 0]], ["larm.twist", [12, 0]], ["rarm.twist", [(-12), 0]]]);
} else { ch = $D([["larm.swing", [12, 0]], ["rarm.swing", [(-12), 0]], ["larm.raise", [6, 0]], ["rarm.raise", [(-6), 0]], ["head.tilt", [(-2.5), 0.5]]]);
}
$ck(_wave_layer, null, [a, $add(t0, $mul(2, F)), t1, segs, ch], [["bounce", 0.18]]);
return t1;
}
if ((kind === "swat")) { base = $D([["rarm.swing", 66.6], ["rarm.raise", 44.1], ["rarm.twist", (-22.5)], ["larm.swing", 78], ["larm.twist", 60], ["torso.roll", (-6)], ["torso.twist", (-12)], ["head.tilt", 10]]);
$ck(pose, null, [a, t0, base], [["dip", false]]);
per = $g(P, "swat_period_fr");
segs = [[1.0, 1.0, 1.0], [(-1.0), 1.0, 2.0]];
ch = $D([["rarm.swing", [17.5, 0]], ["rarm.raise", [10, 0]], ["larm.swing", [7, (per / 2)]]]);
$ck(_wave_layer, null, [a, $add(t0, $mul(2, F)), t1, segs, ch], [["bounce", 0.1], ["ramp_fr", 1.0]]);
return t1;
}
if ((kind === "clap")) { $ck(pose, null, [a, t0, $D([["larm.swing", 72], ["rarm.swing", 72], ["larm.raise", 4], ["rarm.raise", 4], ["larm.twist", 0], ["rarm.twist", 0]])], [["dip", false]]);
segs = [[1.0, 1.0, 1.0], [(-1.0), 1.0, 1.0]];
ch = $D([["larm.raise", [16, 0]], ["rarm.raise", [16, 0]]]);
$ck(_wave_layer, null, [a, $add(t0, $mul(2, F)), t1, segs, ch], [["bounce", 0.12], ["ramp_fr", 1.0]]);
return t1;
}
if ((kind === "draw")) { $ck(pose, null, [a, t0, $D([["rarm.swing", 78], ["rarm.raise", (-10)], ["rarm.twist", 0], ["head.nod", 10]])], [["dip", false]]);
segs = [[1.0, 1.5, 0.5], [(-1.0), 1.5, 0.5]];
ch = $D([["rarm.swing", [9, 0]], ["rarm.raise", [9, 1.0]]]);
$ck(_wave_layer, null, [a, $add(t0, $mul(2, F)), t1, segs, ch], [["bounce", 0.1], ["ramp_fr", 1.0]]);
return t1;
}
if ((kind === "tantrum")) { $ck(pose, null, [a, t0, $D([["arms.raise", [(-60), (-60)]], ["arms.swing", [170, 170]], ["arms.twist", [0, 0]], ["head.nod", (-12)]])], [["dip", false]]);
half = ($mul($g(P, "tantrum_period_fr"), F) / 2);
$1 = $add(t0, F); $2 = 0; tt = $1; i = $2;
while (($cmp($add(tt, half), (t1 + 1e-06)) <= 0)) { s = (($mod(i, 2) === 0) ? 1 : (-1));
($3 = a, $ck($3.move, $3, [tt, $mul(2.5, F), $D([["torso.roll", $mul(15, s)], ["head.tilt", $mul((-8), s)]])], [["ease", "smooth"]]));
($4 = a, $ck($4.move, $4, [$add(tt, F), $mul(2, F), $D([["larm.raise", ((-60) - $mul(15, s))], ["rarm.raise", ((-60) + $mul(15, s))]])], [["ease", "smooth"]]));
leg = ((s > 0) ? "lleg" : "rleg");
($5 = a, $ck($5.move, $5, [$add(tt, $mul(2, F)), $mul(1.5, F), $D([[$add(leg, ".swing"), 35]])], [["ease", "out"]]));
($6 = a, $ck($6.move, $6, [$add(tt, $mul(3.5, F)), $mul(2, F), $D([[$add(leg, ".swing"), 0]])], [["ease", "smooth"]]));
tt = $iadd(tt, half);
i = (i + 1);
}
a.move(tt, $mul(2, F), $D([["torso.roll", 0], ["head.tilt", 0]]));
return t1;
}
throw $b.ValueError(kind);
 }, ["a", "t0", "t1", "kind", "scene"]);
});
$modulo("crowd", ($M) => { let A, EXTRAS, SI, W, _count, _name, _pick, groups, random, setinfo, walkers;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get A() { return A; }, set A(v) { A = v; }, get EXTRAS() { return EXTRAS; }, set EXTRAS(v) { EXTRAS = v; }, get SI() { return SI; }, set SI(v) { SI = v; }, get W() { return W; }, set W(v) { W = v; }, get _count() { return _count; }, set _count(v) { _count = v; }, get _name() { return _name; }, set _name(v) { _name = v; }, get _pick() { return _pick; }, set _pick(v) { _pick = v; }, get groups() { return groups; }, set groups(v) { groups = v; }, get random() { return random; }, set random(v) { random = v; }, get setinfo() { return setinfo; }, set setinfo(v) { setinfo = v; }, get walkers() { return walkers; }, set walkers(v) { walkers = v; }, }));
random = $imp("random");
setinfo = $imp("setinfo");
W = $imp("walk");
A = $imp("act");
SI = $imp("sit");
EXTRAS = ["ben", "zoe", "theo", "nora", "kai", "lily", "milo", "ivy", "dex", "teacher", "principal", "mayor", "jax"];
_count = $D([]);
_name = $f((S) => { let k; k = $m.get(_count, $b.id(S), 0);
$s(_count, $b.id(S), (k + 1));
return $fmt("x%d", k, false);
 }, ["S"]);
_pick = $f((rng, avatars, avoid) => { let pool, $1, $2; pool = ($T($1 = (($x) => { const $r = []; let a, $1; for ($1 of $it($x)) { a = $1; if (!!$in(a, avoid)) continue; $r.push(a); } return $r; })(($T($2 = avatars) ? $2 : EXTRAS))) ? $1 : EXTRAS);
return rng.choice(pool);
 }, ["rng", "avatars", "avoid"]);
walkers = (($d0) => $f((S, t0, t1, n = 6, seed = 1, lanes = null, avatars = null, gait = "walk", avoid = $d0, speed = 4.6, keep_out = null) => { let L, _, a, d, dur, dx, dy, ex, ey, front, i, info, out, rng, sx, sy, u, x0, x1, y0, y1, yaw, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20; info = setinfo.get(S.set);
lanes = ($T($1 = lanes) ? $1 : $g(info, "lanes"));
if (!$T(lanes)) { return [];
}
rng = random.Random(seed);
out = [];
dur = $sub(t1, t0);
for ($2 of $it($b.range(n))) { i = $2; $3 = $un($g(lanes, $mod(i, $b.len(lanes))), 4); x0 = $3[0]; y0 = $3[1]; x1 = $3[2]; y1 = $3[3];
front = (($add(y0, y1) / 2) > 0.5);
if ((rng.random() < 0.5)) { $4 = x1; $5 = y1; $6 = x0; $7 = y0; x0 = $4; y0 = $5; x1 = $6; y1 = $7;
}
for ($8 of $it($b.range(40))) { _ = $8; u = rng.uniform(0.15, 0.85);
$9 = $add(x0, $mul($sub(x1, x0), u)); $10 = $add(y0, $mul($sub(y1, y0), u)); sx = $9; sy = $10;
if (($T(keep_out) && (($cmp($g(keep_out, 0), sx) <= 0) && ($cmp(sx, $g(keep_out, 2)) <= 0)) && (($cmp($g(keep_out, 1), sy) <= 0) && ($cmp(sy, $g(keep_out, 3)) <= 0)))) { continue;
}
if (($T(front) && ($b.abs(sx) < 11.0))) { continue;
}
break;
}
if (($T(front) && ($mul($sub(x1, x0), sx) < 0))) { $11 = x1; $12 = y1; $13 = x0; $14 = y0; x0 = $11; y0 = $12; x1 = $13; y1 = $14;
}
yaw = ($T($b.hasattr(W, "_heading")) ? W._heading(sx, sy, x1, y1) : 0.0);
a = ($15 = S, $ck($15.actor, $15, [_name(S)], [["avatar", _pick(rng, avatars, avoid)], ["x", sx], ["y", sy], ["yaw", yaw]]));
L = $b.max(8.0, $mul($mul(speed, (dur + 1.0)), rng.uniform(0.85, 1.15)));
$16 = $sub(x1, sx); $17 = $sub(y1, sy); dx = $16; dy = $17;
d = $b.max(1e-06, Math.pow($add($mul(dx, dx), $mul(dy, dy)), 0.5));
$18 = $add(sx, $mul((dx / d), L)); $19 = $add(sy, $mul((dy / d), L)); ex = $18; ey = $19;
($20 = W, $ck($20.walk, $20, [a, $add(t0, rng.uniform(0.0, 0.25)), ex, ey], [["scene", S], ["gait", gait], ["stop_at_end", false]]));
if ((rng.random() < 0.5)) { a.face(t0, rng.choice(["happy", "neutral", "smug", "blank"]));
}
a.extra = true;
$m.append(out, a);
}
return out;
 }, ["S", "t0", "t1", "n", "seed", "lanes", "avatars", "gait", "avoid", "speed", "keep_out"]))(["red", "mia"]);
groups = (($d0) => $f((S, t0, t1, n = 3, seed = 2, spots = null, avatars = null, avoid = $d0) => { let a, i, info, out, r, rng, tt, x, y, yaw, $1, $2, $3, $4, $5, $6, $7; info = setinfo.get(S.set);
spots = $b.list(($T($1 = spots) ? $1 : $g(info, "spots")));
rng = random.Random(seed);
rng.shuffle(spots);
out = [];
for ($2 of $it($b.enumerate($sl(spots, null, n, null)))) { $3 = $un($2, 2); i = $3[0]; $4 = $un($3[1], 3); x = $4[0]; y = $4[1]; yaw = $4[2]; a = ($5 = S, $ck($5.actor, $5, [_name(S)], [["avatar", _pick(rng, avatars, avoid)], ["x", x], ["y", y], ["yaw", yaw]]));
($6 = SI, $ck($6.hold, $6, [a, t0, t1], [["kind", "alive"]]));
tt = $add(t0, rng.uniform(0.2, 0.8));
while (($cmp(tt, (t1 - 0.6)) < 0)) { r = rng.random();
if ((r < 0.35)) { ($7 = A, $ck($7.look, $7, [a, tt], [["turn", rng.uniform((-40), 40)], ["nod", rng.uniform((-6), 8)]]));
} else { if ((r < 0.55)) { A.nod(a, tt);
} else { if ((r < 0.7)) { A.pose(a, tt, rng.choice(["shrug", "hips", "arms_crossed"]));
}
}
}
tt = $iadd(tt, rng.uniform(0.9, 1.8));
}
a.face(t0, rng.choice(["happy", "neutral", "joy", "smug"]));
a.extra = true;
$m.append(out, a);
}
return out;
 }, ["S", "t0", "t1", "n", "seed", "spots", "avatars", "avoid"]))(["red", "mia"]);
});
$modulo("use", ($M) => { let F, alive_layer, anim, eat, give, hold_ropes, lie, math, ride, sleep_layer;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get F() { return F; }, set F(v) { F = v; }, get alive_layer() { return alive_layer; }, set alive_layer(v) { alive_layer = v; }, get anim() { return anim; }, set anim(v) { anim = v; }, get eat() { return eat; }, set eat(v) { eat = v; }, get give() { return give; }, set give(v) { give = v; }, get hold_ropes() { return hold_ropes; }, set hold_ropes(v) { hold_ropes = v; }, get lie() { return lie; }, set lie(v) { lie = v; }, get math() { return math; }, set math(v) { math = v; }, get ride() { return ride; }, set ride(v) { ride = v; }, get sleep_layer() { return sleep_layer; }, set sleep_layer(v) { sleep_layer = v; }, }));
math = $imp("math");
anim = $imp("anim");
F = anim.F30;
alive_layer = $f((a, t0, t1, deg = 1.6) => { let Ts, _live, env, n, ph, seed; seed = $b.sum((($x) => { const $r = []; let c, $1; for ($1 of $it($x)) { c = $1; $r.push($b.ord(c)); } return $r; })(a.name));
ph = (($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($mul((($mod($mul($mul(seed, (i + 3)), 2654435761), 1000) / 1000.0) * 2), math.pi)); } return $r; })($b.range(8));
Ts = [$mul(47, F), $mul(71, F), $mul(89, F)];
n = $f((i, t) => { return ((0.6 * math.sin((($mul($mul(2, math.pi), t) / $g(Ts, $mod(i, 3))) + $g(ph, i)))) + (0.4 * math.sin((($mul($mul(2, math.pi), t) / $g(Ts, $mod((i + 1), 3))) + $g(ph, $mod((i + 4), 8))))));
 }, ["i", "t"]);
env = $f((t) => { if ((($cmp(t, t0) < 0) || ($cmp(t, t1) > 0))) { return 0.0;
}
return $b.min(1.0, ($sub(t, t0) / 0.2), ($sub(t1, t) / 0.2));
 }, ["t"]);
_live = a.layer($f((actor, t) => { let e; e = env(t);
if ((e <= 0)) { return $D([]);
}
return $D([["torso.roll", $mul($mul(deg, n(0, t)), e)], ["head.tilt", $mul($mul(deg, n(1, t)), e)], ["head.nod", $mul($mul($mul(deg, 0.8), n(2, t)), e)], ["head.turn", $mul($mul($mul(deg, 1.4), n(3, t)), e)], ["larm.swing", $mul($mul(deg, n(4, t)), e)], ["rarm.swing", $mul($mul(deg, n(5, t)), e)]]);
 }, ["actor", "t"]));
return t1;
 }, ["a", "t0", "t1", "deg"]);
lie = $f((a, t, x, y, z = 0.0, yaw = 0.0, dur = 0.45, face = null) => { let $1; if ($T(face)) { a.face(t, face);
}
($1 = a, $ck($1.move, $1, [t, dur, $D([["root.x", x], ["root.y", y], ["root.z", z], ["root.yaw", yaw], ["torso.pitch", (-90.0)], ["torso.roll", 0.0], ["torso.twist", 0.0], ["head.nod", (-12.0)], ["head.turn", 0.0], ["head.tilt", 0.0], ["larm.swing", 0.0], ["rarm.swing", 0.0], ["larm.raise", 6.0], ["rarm.raise", 6.0], ["lleg.swing", 0.0], ["rleg.swing", 0.0], ["lleg.raise", 2.0], ["rleg.raise", 2.0]])], [["ease", "smooth"]]));
return $add(t, dur);
 }, ["a", "t", "x", "y", "z", "yaw", "dur", "face"]);
hold_ropes = $f((a, t) => { let $1; ($1 = a, $ck($1.move, $1, [t, 0.25, $D([["larm.swing", 165.0], ["rarm.swing", 165.0], ["larm.raise", 6.0], ["rarm.raise", 6.0]])], [["ease", "smooth"]]));
return (t + 0.25);
 }, ["a", "t"]);
sleep_layer = $f((a, t0, t1) => { let _breathe; _breathe = a.layer($f((actor, t) => { if ((($cmp(t, t0) < 0) || ($cmp(t, t1) > 0))) { return $D([]);
}
return $D([["head.nod", (1.5 * math.sin(($mul($mul(2, math.pi), $sub(t, t0)) / 2.6)))]]);
 }, ["actor", "t"]));
return t1;
 }, ["a", "t0", "t1"]);
eat = $f((a, t0, t1, every = 0.55) => { let down, t, up, $1, $2; t = t0;
up = $D([["rarm.swing", 142.0], ["rarm.raise", (-18.0)], ["rarm.twist", 25.0], ["head.nod", (-6.0)]]);
down = $D([["rarm.swing", 70.0], ["rarm.raise", (-6.0)], ["rarm.twist", 0.0], ["head.nod", 2.0]]);
while (($cmp($add(t, every), t1) <= 0)) { ($1 = a, $ck($1.move, $1, [t, $mul(every, 0.4), up], [["ease", "smooth"]]));
($2 = a, $ck($2.move, $2, [$add(t, $mul(every, 0.55)), $mul(every, 0.4), down], [["ease", "smooth"]]));
t = $iadd(t, every);
}
return t;
 }, ["a", "t0", "t1", "every"]);
ride = $f((scene, a, t0, t1, x1, y1, bike_color = null) => { let _pedal, i, keys, n, tt, u, x0, y0, yaw, $1, $2, $3, $4, $5; $1 = a.value("root.x", t0); $2 = a.value("root.y", t0); x0 = $1; y0 = $2;
yaw = math.degrees(math.atan2((-$sub(x1, x0)), $sub(y1, y0)));
($3 = a, $ck($3.move, $3, [t0, 0.2, $D([["root.yaw", yaw], ["root.ground", 0.0], ["root.z", 1.25], ["torso.pitch", 18.0], ["larm.swing", 62.0], ["rarm.swing", 62.0], ["larm.raise", 8.0], ["rarm.raise", 8.0]])], [["ease", "smooth"]]));
($4 = a, $ck($4.move, $4, [(t0 + 0.2), ($sub(t1, t0) - 0.2), $D([["root.x", x1], ["root.y", y1]])], [["ease", "linear"]]));
_pedal = a.layer($f((actor, t) => { let ph; if ((($cmp(t, t0) < 0) || ($cmp(t, t1) > 0))) { return $D([]);
}
ph = ($mul($mul(2, math.pi), $sub(t, t0)) / 0.6);
return $D([["lleg.swing", (45 + (30 * math.sin(ph)))], ["rleg.swing", (45 + (30 * math.sin($add(ph, math.pi))))]]);
 }, ["actor", "t"]));
keys = [];
n = 12;
for ($5 of $it($b.range((n + 1)))) { i = $5; tt = (t0 + ($mul($sub(t1, t0), i) / n));
u = $b.max(0.0, (($sub(tt, t0) - 0.2) / $b.max(1e-06, ($sub(t1, t0) - 0.2))));
$m.append(keys, [tt, $add(x0, $mul($sub(x1, x0), u)), $add(y0, $mul($sub(y1, y0), u)), yaw, 0.0]);
}
$m.append(scene.props, $D([["kind", "lib"], ["prop", "bike"], ["name", "bike"], ["pos", [x0, y0, 0.0]], ["yaw", yaw], ["size", [0.7, 4.6, 3.0]], ["path", keys]]));
return t1;
 }, ["scene", "a", "t0", "t1", "x1", "y1", "bike_color"]);
give = $f((giver, taker, t, item, hold_from = null, hold_to = null) => { let a, face_g, gx, gy, reach, tx, ty, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10; for ($1 of $it([giver, taker])) { a = $1; if (!$T($b.hasattr(a, "held"))) { a.held = [];
}
}
$m.append(giver.held, [item, $b.round(((hold_from != null) ? hold_from : (t - 0.6)), 3), $b.round(t, 3)]);
$m.append(taker.held, [item, $b.round(t, 3), $b.round(((hold_to != null) ? hold_to : (t + 2.0)), 3)]);
$2 = giver.value("root.x", t); $3 = giver.value("root.y", t); gx = $2; gy = $3;
$4 = taker.value("root.x", t); $5 = taker.value("root.y", t); tx = $4; ty = $5;
face_g = math.degrees(math.atan2((-$sub(tx, gx)), $sub(ty, gy)));
($6 = giver, $ck($6.move, $6, [(t - 0.7), 0.25, $D([["root.yaw", face_g]])], [["ease", "smooth"]]));
($7 = taker, $ck($7.move, $7, [(t - 0.6), 0.25, $D([["root.yaw", (face_g + 180.0)]])], [["ease", "smooth"]]));
reach = $D([["rarm.swing", 88.0], ["rarm.raise", (-6.0)]]);
($8 = giver, $ck($8.move, $8, [(t - 0.4), 0.3, reach], [["ease", "smooth"]]));
($9 = taker, $ck($9.move, $9, [(t - 0.2), 0.25, reach], [["ease", "smooth"]]));
($10 = giver, $ck($10.move, $10, [(t + 0.3), 0.35, $D([["rarm.swing", 0.0], ["rarm.raise", 0.0]])], [["ease", "smooth"]]));
return (t + 0.65);
 }, ["giver", "taker", "t", "item", "hold_from", "hold_to"]);
});
$modulo("shots", ($M) => { let ASPECT, F, P, Rig, _B, _BE, _anchor, _backing_az, _basis, _check_amount, _check_clear, _check_drift, _cross, _cut, _dot, _extent, _follow, _fr, _install_move, _is_actor, _ls, _norm, _orbit_of, _profile, _sig, _sky, _sub, _top_y, _u, _yaw, anim, check, counter, crash, dutch, fly, frame, handheld, jerk, jolt, kick, math, on, os, ots, points, prepare, project, punch, random, rig, shake, shot, shout, slap, sys, whip;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get ASPECT() { return ASPECT; }, set ASPECT(v) { ASPECT = v; }, get F() { return F; }, set F(v) { F = v; }, get P() { return P; }, set P(v) { P = v; }, get Rig() { return Rig; }, set Rig(v) { Rig = v; }, get _B() { return _B; }, set _B(v) { _B = v; }, get _BE() { return _BE; }, set _BE(v) { _BE = v; }, get _anchor() { return _anchor; }, set _anchor(v) { _anchor = v; }, get _backing_az() { return _backing_az; }, set _backing_az(v) { _backing_az = v; }, get _basis() { return _basis; }, set _basis(v) { _basis = v; }, get _check_amount() { return _check_amount; }, set _check_amount(v) { _check_amount = v; }, get _check_clear() { return _check_clear; }, set _check_clear(v) { _check_clear = v; }, get _check_drift() { return _check_drift; }, set _check_drift(v) { _check_drift = v; }, get _cross() { return _cross; }, set _cross(v) { _cross = v; }, get _cut() { return _cut; }, set _cut(v) { _cut = v; }, get _dot() { return _dot; }, set _dot(v) { _dot = v; }, get _extent() { return _extent; }, set _extent(v) { _extent = v; }, get _follow() { return _follow; }, set _follow(v) { _follow = v; }, get _fr() { return _fr; }, set _fr(v) { _fr = v; }, get _install_move() { return _install_move; }, set _install_move(v) { _install_move = v; }, get _is_actor() { return _is_actor; }, set _is_actor(v) { _is_actor = v; }, get _ls() { return _ls; }, set _ls(v) { _ls = v; }, get _norm() { return _norm; }, set _norm(v) { _norm = v; }, get _orbit_of() { return _orbit_of; }, set _orbit_of(v) { _orbit_of = v; }, get _profile() { return _profile; }, set _profile(v) { _profile = v; }, get _sig() { return _sig; }, set _sig(v) { _sig = v; }, get _sky() { return _sky; }, set _sky(v) { _sky = v; }, get _sub() { return _sub; }, set _sub(v) { _sub = v; }, get _top_y() { return _top_y; }, set _top_y(v) { _top_y = v; }, get _u() { return _u; }, set _u(v) { _u = v; }, get _yaw() { return _yaw; }, set _yaw(v) { _yaw = v; }, get anim() { return anim; }, set anim(v) { anim = v; }, get check() { return check; }, set check(v) { check = v; }, get counter() { return counter; }, set counter(v) { counter = v; }, get crash() { return crash; }, set crash(v) { crash = v; }, get dutch() { return dutch; }, set dutch(v) { dutch = v; }, get fly() { return fly; }, set fly(v) { fly = v; }, get frame() { return frame; }, set frame(v) { frame = v; }, get handheld() { return handheld; }, set handheld(v) { handheld = v; }, get jerk() { return jerk; }, set jerk(v) { jerk = v; }, get jolt() { return jolt; }, set jolt(v) { jolt = v; }, get kick() { return kick; }, set kick(v) { kick = v; }, get math() { return math; }, set math(v) { math = v; }, get on() { return on; }, set on(v) { on = v; }, get os() { return os; }, set os(v) { os = v; }, get ots() { return ots; }, set ots(v) { ots = v; }, get points() { return points; }, set points(v) { points = v; }, get prepare() { return prepare; }, set prepare(v) { prepare = v; }, get project() { return project; }, set project(v) { project = v; }, get punch() { return punch; }, set punch(v) { punch = v; }, get random() { return random; }, set random(v) { random = v; }, get rig() { return rig; }, set rig(v) { rig = v; }, get shake() { return shake; }, set shake(v) { shake = v; }, get shot() { return shot; }, set shot(v) { shot = v; }, get shout() { return shout; }, set shout(v) { shout = v; }, get slap() { return slap; }, set slap(v) { slap = v; }, get sys() { return sys; }, set sys(v) { sys = v; }, get whip() { return whip; }, set whip(v) { whip = v; }, }));
math = $imp("math");
os = $imp("os");
random = $imp("random");
sys = $imp("sys");
_B = os.path.dirname(os.path.dirname(os.path.abspath("/bounce/camera/shots.py")));
anim = $imp("anim");
try { _BE = $imp("bounce_ease");
} catch ($e) { if ($is($e, $b.Exception)) { _BE = null;
} else throw $e; }
F = (1 / 30.0);
ASPECT = (9 / 16.0);
P = $D([["size", $D([["wide", 0.25], ["medium", 0.52], ["close", 0.85], ["xclose", 1.45]])], ["top_y", $D([["medium", 0.34], ["close", 0.35], ["xclose", 0.33]])], ["wide_centre", 0.6], ["group_width", 0.9], ["height", $D([["chest", 2.5], ["ground", 0.6], ["high", null], ["shoulder", 4.0]])], ["high_el", 30.0], ["top_el", 78.0], ["level_el", $D([["chest", [(-8.0), 5.0]], ["shoulder", [(-6.0), 6.0]]])], ["ground_el", [8.0, 22.0]], ["ground_el_sky", [15.0, 35.0]], ["fov", 50.0], ["fov_ground", 72.0], ["backing_az", 60.0], ["backing_range", [5.0, 25.0]], ["decay", 0.85], ["amount", $D([["push", 0.3], ["pull", 0.15], ["orbit", 0.0], ["hold", 0.0]])], ["drift", $D([["push", 0.35], ["pull", 0.3], ["orbit", 0.22], ["hold", 0.0]])], ["orbit", $D([["orbit", 20.0]])], ["orbit_drift", $D([["orbit", 0.45]])], ["shot_dolly", 0.15], ["follow_alpha", 0.15], ["follow_z", 0.35], ["follow_dead", 0.5], ["follow_lead", 0.12], ["bell", [0.03, 0.08, 0.16, 0.21, 0.17, 0.14, 0.11, 0.08, 0.04, 0.01]], ["punch_amount", 0.12], ["shout", [0.45, 0.4, 0.15]], ["shout_antic_vel", [0.32, 0.22, 0.25, 0.21]], ["shout_amount", 0.25], ["shout_antic", 0.15], ["shout_antic_fr", 4], ["shout_hold_fr", 1], ["kick_back", 0.2], ["kick_fr", 2], ["kick_down", 0.07], ["kick_roll", 4.0], ["kick_decay", 0.82], ["kick_recover", 0.75], ["kick_dolly", 0.6], ["kick_tilt_recover", 0.0], ["slap_in", [0.45, 0.4, 0.15]], ["slap_out", [0.26, 0.31, 0.2, 0.1, 0.06, 0.04, 0.02, 0.01]], ["slap_amount", 0.14], ["jolt_amount", (-0.039)], ["jolt_back", 0.3], ["whip_peak", 0.38], ["whip_ramp", [0.25, 0.7, 1.0]], ["whip_land", [0.33]], ["fly_approach", [0.1, 0.3, 0.35, 0.25]], ["fly_wrap_fr", 5], ["fly_r", 2.0], ["fly_wrap_deg", 135.0], ["fly_wrap_el", [0.0, 10.0]], ["fly_release", 0.5], ["fly_settle_fr", 6], ["fly_fov", 60.0], ["fly_max_len", 14.0], ["fly_lift", 0.3], ["shake_x", [0.002, 0.024]], ["shake_y", 0.011], ["shake_flip", 0.6], ["shake_jitter", 0.15], ["dutch_fr", 2], ["dutch_rate", 0.2], ["crash_fr", 9], ["crash_amount", 1.1], ["caption_band", [0.15, 0.28]], ["max_turn", 40.0], ["max_sky", 0.5]]);
_u = $f((az, el) => { let a, e, $1, $2; $1 = math.radians(az); $2 = math.radians(el); a = $1; e = $2;
return [((-math.sin(a)) * math.cos(e)), (math.cos(a) * math.cos(e)), math.sin(e)];
 }, ["az", "el"]);
_sub = $f((a, b) => { return [$sub($g(a, 0), $g(b, 0)), $sub($g(a, 1), $g(b, 1)), $sub($g(a, 2), $g(b, 2))];
 }, ["a", "b"]);
_dot = $f((a, b) => { return $add($add($mul($g(a, 0), $g(b, 0)), $mul($g(a, 1), $g(b, 1))), $mul($g(a, 2), $g(b, 2)));
 }, ["a", "b"]);
_cross = $f((a, b) => { return [$sub($mul($g(a, 1), $g(b, 2)), $mul($g(a, 2), $g(b, 1))), $sub($mul($g(a, 2), $g(b, 0)), $mul($g(a, 0), $g(b, 2))), $sub($mul($g(a, 0), $g(b, 1)), $mul($g(a, 1), $g(b, 0)))];
 }, ["a", "b"]);
_norm = $f((a) => { let n, $1; n = ($T($1 = math.sqrt(_dot(a, a))) ? $1 : 1e-09);
return [($g(a, 0) / n), ($g(a, 1) / n), ($g(a, 2) / n)];
 }, ["a"]);
_basis = $f((pos, target, roll = 0.0) => { let c, f, r, s, up, $1, $2, $3, $4; f = _norm(_sub(target, pos));
r = _cross(f, [0, 0, 1]);
if ((_dot(r, r) < 1e-09)) { r = [1, 0, 0];
}
r = _norm(r);
up = _cross(r, f);
if ($T(roll)) { $1 = math.cos(math.radians(roll)); $2 = math.sin(math.radians(roll)); c = $1; s = $2;
$3 = $b.tuple((($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($add($mul(c, $g(r, i)), $mul(s, $g(up, i)))); } return $r; })($b.range(3))); $4 = $b.tuple((($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($add($mul((-s), $g(r, i)), $mul(c, $g(up, i)))); } return $r; })($b.range(3))); r = $3; up = $4;
}
return [f, r, up];
 }, ["pos", "target", "roll"]);
project = $f((c, p) => { let d, f, k, r, up, xh, yh, z, $1; $1 = $un(_basis($g(c, "pos"), $g(c, "target"), $g(c, "roll")), 3); f = $1[0]; r = $1[1]; up = $1[2];
d = _sub(p, $g(c, "pos"));
z = _dot(d, f);
if ((z <= 1e-06)) { return [0.5, 0.5, z];
}
k = (1.0 / $mul((2 * math.tan((math.radians($g(c, "fov")) / 2))), z));
xh = $sub($mul(_dot(d, r), k), $g(c, "sx"));
yh = $sub($mul(_dot(d, up), k), $g(c, "sy"));
return [(0.5 + (xh / ASPECT)), (0.5 - yh), z];
 }, ["c", "p"]);
_profile = $f((vel) => { let cum, f, tot, v, $1; tot = $b.float($b.sum(vel));
cum = [0.0];
for ($1 of $it(vel)) { v = $1; $m.append(cum, ($g(cum, (-1)) + (v / tot)));
}
f = $f((n) => { let i; if ((n <= 0)) { return 0.0;
}
if ((n >= $b.len(vel))) { return 1.0;
}
i = $b.int(n);
return $add($g(cum, i), $mul($sub($g(cum, (i + 1)), $g(cum, i)), $sub(n, i)));
 }, ["n"]);
return f;
 }, ["vel"]);
_ls = $f((amount) => { return math.log((1 + amount));
 }, ["amount"]);
_fr = $f((t, t0) => { return ($sub(t, t0) / F);
 }, ["t", "t0"]);
_check_amount = $f((name, v, lo = (-0.9), hi = 3.0) => { if (((v != null) && !(($cmp(lo, v) < 0) && ($cmp(v, hi) < 0)))) { throw $b.ValueError($fmt("%s=%r: amounts are fractions (0.25 = +25 %%), expected %g..%g", [name, v, lo, hi], true));
}
 }, ["name", "v", "lo", "hi"]);
_check_drift = $f((name, v) => { if (((v == null) || (v === 0))) { return null;
}
if ((($b.abs(v) > 3.0) || ($b.abs(v) < 0.02))) { throw $b.ValueError($fmt("%s=%r: drifts are PERCENT per frame (0.35 = 0.35 %%/fr), expected 0.02..3", [name, v], true));
}
 }, ["name", "v"]);
_sig = $f((S) => { return $b.tuple((($x) => { const $r = []; let a, $1, $2; for ($1 of $it($x)) { a = $1; $r.push([$b.len(a.layers), $b.sum((($x) => { const $r = []; let c, $1; for ($1 of $it($x)) { c = $1; $r.push($b.len(c.keys)); } return $r; })($m.values(a.ch))), $sl($b.repr($b.sorted($m.items(a.spring))), null, 200, null), $b.len(($T($2 = $b.getattr(a, "spring_switch", [])) ? $2 : []))]); } return $r; })(S.actors));
 }, ["S"]);
prepare = $f((S) => { let sig; sig = _sig(S);
if ((!$eq($b.getattr(S, "_shots_sig", null), sig) || $T($b.any((($x) => { const $r = []; let a, $1, $2; for ($1 of $it($x)) { a = $1; $r.push(($T($2 = !$T(a._sim)) ? $b.any((($x) => { const $r = []; let c, $1; for ($1 of $it($x)) { c = $1; $r.push(c.keys); } return $r; })($m.values(a.ch))) : $2)); } return $r; })(S.actors))))) { S.prepare();
S._shots_sig = sig;
}
 }, ["S"]);
_is_actor = $f((x) => { return $b.hasattr(x, "bounds");
 }, ["x"]);
points = $f((subject, t) => { let _, b, hx, hy, pts, sx, sy, sz, x, x0, x1, y, y0, y1, z, z0, z1, $1, $2, $3, $4, $5, $6, $7; if ($T(_is_actor(subject))) { b = subject.bounds(t);
$1 = $un([$g(b, "min"), $g(b, "max")], 2); $2 = $un($1[0], 3); x0 = $2[0]; y0 = $2[1]; z0 = $2[2]; $3 = $un($1[1], 3); x1 = $3[0]; y1 = $3[1]; z1 = $3[2];
z1 = $b.max(z1, 0.1);
z0 = $b.min($b.max(z0, 0.0), (z1 - 3.2));
pts = (($x) => { const $r = []; let x, y, z, $1, $2, $3; for ($1 of $it($x)) { x = $1;for ($2 of $it([y0, y1])) { y = $2;for ($3 of $it([z0, z1])) { z = $3; $r.push([x, y, z]); } } } return $r; })([x0, x1]);
$4 = $un($g(b, "head"), 3); hx = $4[0]; hy = $4[1]; _ = $4[2];
$m.append(pts, [hx, hy, $g(b, "top")]);
return [pts, $g(b, "head")];
}
$5 = $un([$g(subject, "pos"), $g(subject, "size")], 2); $6 = $un($5[0], 3); x = $6[0]; y = $6[1]; z = $6[2]; $7 = $un($5[1], 3); sx = $7[0]; sy = $7[1]; sz = $7[2];
pts = (($x) => { const $r = []; let i, j, k, $1, $2, $3; for ($1 of $it($x)) { i = $1;for ($2 of $it([(-1), 1])) { j = $2;for ($3 of $it([0, 1])) { k = $3; $r.push([(x + ($mul(i, sx) / 2)), (y + ($mul(j, sy) / 2)), $add(z, $mul(k, sz))]); } } } return $r; })([(-1), 1]);
return [pts, [x, y, $add(z, $mul(sz, 0.8))]];
 }, ["subject", "t"]);
_yaw = $f((subject, t) => { if ($T(_is_actor(subject))) { return math.degrees($g(subject.world(t), "yaw"));
}
return $m.get(subject, "yaw", 0.0);
 }, ["subject", "t"]);
{ class $C { constructor(...a) { this.__init__?.(...a); } }
$C.prototype.__init__ = $f(function (cam) { const self = this; self.cam = cam;
self.zooms = [];
self.offs = [];
cam.layer($bound(self, "layer"));
cam.rig = self;
 }, ["cam"]);
$C.prototype.zoom = $f(function (fn, dolly = 0.0) { const self = this; $m.append(self.zooms, [fn, dolly]);
 }, ["fn", "dolly"]);
$C.prototype.off = $f(function (fn) { const self = this; $m.append(self.offs, fn);
 }, ["fn"]);
$C.prototype.base = $f(function (t) { const self = this; let a, ax, cam, f, tt, v, $1, $2, $3, $4, $5, $6; cam = self.cam;
v = (($x) => { const $r = $D(); let n, $1; for ($1 of $it($x)) { n = $1; $r.set(n, $g(cam.ch, n).sample(t)); } return $r; })(cam.NAMES);
for ($1 of $it(cam.follows)) { f = $1; if ((($cmp($g(f, "start"), t) <= 0) && ($cmp(t, $g(f, "end")) <= 0))) { $2 = $g(f, "actor"); $3 = $sub(t, $g(f, "lag")); a = $2; tt = $3;
for ($4 of $it("xyz")) { ax = $4; if ($in(ax, $g(f, "axes"))) { $5 = v; $6 = $add("t", ax); $s($5, $6, $iadd($g($5, $6), $mul($g(f, "weight"), a.value($add("root.", ax), tt))));
}
}
}
}
return v;
 }, ["t"]);
$C.prototype.layer = $f(function (t) { const self = this; let T, az, b, dist, el, fn, fov, k, o, pos, u, v, z, zd, zf, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13; if ((!$T(self.zooms) && !$T(self.offs))) { return $D([]);
}
b = self.base(t);
$1 = 0.0; zd = $1; zf = $1;
for ($2 of $it(self.zooms)) { $3 = $un($2, 2); fn = $3[0]; k = $3[1]; z = fn(t);
zd = $iadd(zd, $mul(k, z));
zf = $iadd(zf, $mul((1 - k), z));
}
o = $D([["roll", 0.0], ["az", 0.0], ["el", 0.0], ["pan", 0.0], ["tilt", 0.0], ["dx", 0.0], ["dy", 0.0], ["dz", 0.0], ["sx", 0.0], ["sy", 0.0], ["shx", 0.0], ["shy", 0.0]]);
for ($4 of $it(self.offs)) { fn = $4; for ($5 of $it($m.items(($T($6 = fn(t)) ? $6 : $D([]))))) { $7 = $un($5, 2); k = $7[0]; v = $7[1]; $8 = o; $9 = k; $s($8, $9, $iadd($g($8, $9), v));
}
}
dist = $mul($g(b, "dist"), math.exp((-zd)));
fov = math.degrees((2 * math.atan((math.tan((math.radians($g(b, "fov")) / 2)) * math.exp((-zf))))));
$10 = $add($g(b, "az"), $g(o, "az")); $11 = $add($g(b, "el"), $g(o, "el")); az = $10; el = $11;
T = [$add($g(b, "tx"), $g(o, "dx")), $add($g(b, "ty"), $g(o, "dy")), $add($g(b, "tz"), $g(o, "dz"))];
if (($T($g(o, "pan")) || $T($g(o, "tilt")))) { u = _u(az, el);
pos = $b.tuple((($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($add($g(T, i), $mul(dist, $g(u, i)))); } return $r; })($b.range(3)));
$12 = $add(az, $g(o, "pan")); $13 = $sub(el, $g(o, "tilt")); az = $12; el = $13;
u = _u(az, el);
T = $b.tuple((($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($sub($g(pos, i), $mul(dist, $g(u, i)))); } return $r; })($b.range(3)));
}
return $D([["tx", $sub($g(T, 0), $g(b, "tx"))], ["ty", $sub($g(T, 1), $g(b, "ty"))], ["tz", $sub($g(T, 2), $g(b, "tz"))], ["dist", $sub(dist, $g(b, "dist"))], ["az", $sub(az, $g(b, "az"))], ["el", $sub(el, $g(b, "el"))], ["fov", $sub(fov, $g(b, "fov"))], ["roll", $g(o, "roll")], ["sx", $add($mul($g(o, "sx"), ASPECT), $g(o, "shx"))], ["sy", $add($g(o, "sy"), $g(o, "shy"))]]);
 }, ["t"]);
Rig = $class($C); }
rig = $f((cam) => { let $1; return ($T($1 = $b.getattr(cam, "rig", null)) ? $1 : Rig(cam));
 }, ["cam"]);
_top_y = $f((frac, size) => { let T; T = $g(P, "top_y");
if (($T($b.isinstance(size, $b.str)) && $in(size, T))) { return $g(T, size);
}
if ((frac <= 0.6)) { return $g(T, "medium");
}
if ((frac <= 1.0)) { return ($g(T, "medium") + ($mul($sub($g(T, "close"), $g(T, "medium")), (frac - 0.6)) / 0.4));
}
return $g(T, "xclose");
 }, ["frac", "size"]);
_extent = $f((pts, az, el) => { let _, f, r, rs, up, us, $1; f = $b.tuple((($x) => { const $r = []; let x, $1; for ($1 of $it($x)) { x = $1; $r.push((-x)); } return $r; })(_u(az, el)));
$1 = $un(_basis([0, 0, 0], f), 3); _ = $1[0]; r = $1[1]; up = $1[2];
us = (($x) => { const $r = []; let p, $1; for ($1 of $it($x)) { p = $1; $r.push(_dot(p, up)); } return $r; })(pts);
rs = (($x) => { const $r = []; let p, $1; for ($1 of $it($x)) { p = $1; $r.push(_dot(p, r)); } return $r; })(pts);
return [$sub($b.max(us), $b.min(us)), $sub($b.max(rs), $b.min(rs)), ($add($b.max(us), $b.min(us)) / 2), ($add($b.max(rs), $b.min(rs)) / 2)];
 }, ["pts", "az", "el"]);
_backing_az = $f((S, centre, caz, fov) => { let _, a, along, best, d, hf, hi, k, lat, lo, p, score, sx, sy, v, x, y, $1, $2, $3, $4, $5, $6; $1 = $un($g(P, "backing_range"), 2); lo = $1[0]; hi = $1[1];
hf = math.atan($mul(math.tan((math.radians(fov) / 2)), ASPECT));
best = null;
for ($2 of $it($b.range((-$b.int($g(P, "backing_az"))), ($b.int($g(P, "backing_az")) + 1), 5))) { k = $2; a = $add(caz, k);
d = $b.tuple((($x) => { const $r = []; let x, $1; for ($1 of $it($x)) { x = $1; $r.push((-x)); } return $r; })(_u(a, 0)));
for ($3 of $it(S.props)) { p = $3; if (!$in("size", p)) { continue;
}
$4 = $un([$g(p, "pos"), $g(p, "size")], 2); $5 = $un($4[0], 3); x = $5[0]; y = $5[1]; _ = $5[2]; $6 = $un($4[1], 3); sx = $6[0]; sy = $6[1]; _ = $6[2];
v = [$sub(x, $g(centre, 0)), $sub(y, $g(centre, 1)), 0];
along = _dot(v, d);
lat = $b.abs($sub($mul($g(v, 0), $g(d, 1)), $mul($g(v, 1), $g(d, 0))));
if (((($cmp(lo, along) <= 0) && ($cmp(along, hi) <= 0)) && ($cmp(lat, ($mul(along, math.tan(hf)) + ($b.max(sx, sy) / 2))) < 0))) { score = (along + (0.15 * $b.abs(k)));
if (((best == null) || ($cmp(score, $g(best, 0)) < 0))) { best = [score, a];
}
}
}
}
return ($T(best) ? $g(best, 1) : caz);
 }, ["S", "centre", "caz", "fov"]);
frame = $f((S, subject, t, size = "medium", height = "chest", az = 0.0, fov = null, side = 0.0, el = null, face_y = null, backing = false, width = null, world_az = false, top_y = null) => { let _, caz, cr, cu, dist, e, eh, ev, frac, group, h, head_u, heads, hi, lo, p, pts, s, subs, tanh_, tgt, top_u, up, v_head, vh, xs, ys, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14; prepare(S);
subs = ($T($b.isinstance(subject, [$b.list, $b.tuple])) ? subject : [subject]);
group = ($T($1 = ($b.len(subs) > 1)) ? $1 : (size === "group"));
$2 = []; $3 = []; pts = $2; heads = $3;
for ($4 of $it(subs)) { s = $4; $5 = $un(points(s, t), 2); p = $5[0]; h = $5[1];
pts = $iadd(pts, p);
if ($T(_is_actor(s))) { $m.append(heads, h);
}
}
if (!$T(heads)) { heads = [$g(points($g(subs, 0), t), 1)];
}
if ($T(group)) { $6 = (($x) => { const $r = []; let p, $1; for ($1 of $it($x)) { p = $1; $r.push($g(p, 0)); } return $r; })(pts); $7 = (($x) => { const $r = []; let p, $1; for ($1 of $it($x)) { p = $1; $r.push($g(p, 1)); } return $r; })(pts); xs = $6; ys = $7;
tgt = [($add($b.min(xs), $b.max(xs)) / 2), ($add($b.min(ys), $b.max(ys)) / 2), ($b.sum((($x) => { const $r = []; let h, $1; for ($1 of $it($x)) { h = $1; $r.push($g(h, 2)); } return $r; })(heads)) / $b.len(heads))];
} else { tgt = $g(heads, 0);
}
frac = null;
if ((size !== "group")) { frac = ($T($b.isinstance(size, $b.str)) ? $m.get($g(P, "size"), size, size) : $b.float(size));
if (!((0.05 < frac) && (frac < 3))) { throw $b.ValueError($fmt("size=%r: wide|medium|close|xclose|group or a fraction 0.05..3", [size], true));
}
}
if ((fov == null)) { fov = ((height === "ground") ? $g(P, "fov_ground") : $g(P, "fov"));
}
caz = ($T(world_az) ? az : $add(_yaw($g(subs, 0), t), az));
if ($T(backing)) { caz = _backing_az(S, tgt, caz, fov);
}
tanh_ = math.tan((math.radians(fov) / 2));
e = ((el == null) ? $m.get($D([["high", $g(P, "high_el")], ["top", $g(P, "top_el")], ["ground", (-12.0)]]), height, 0.0) : el);
for ($8 of $it($b.range(3))) { _ = $8; $9 = $un(_extent(pts, caz, e), 4); ev = $9[0]; eh = $9[1]; cu = $9[2]; cr = $9[3];
if ($T(group)) { dist = (eh / $mul($mul($mul(($T($10 = width) ? $10 : $g(P, "group_width")), ASPECT), 2), tanh_));
if ($T(frac)) { dist = $b.max(dist, (ev / $mul($mul(frac, 2), tanh_)));
}
} else { dist = (ev / $mul($mul(frac, 2), tanh_));
}
if (((el == null) && !$in(height, ["high", "top"]))) { h = ($T($b.isinstance(height, $b.str)) ? $m.get($g(P, "height"), height) : $b.float(height));
e = math.degrees(math.asin($b.max((-0.95), $b.min(0.95, ($sub(h, $g(tgt, 2)) / dist)))));
if ((height === "ground")) { $11 = $un(($T($b.getattr(S, "skybox", false)) ? $g(P, "ground_el_sky") : $g(P, "ground_el")), 2); lo = $11[0]; hi = $11[1];
e = $b.max((-hi), $b.min((-lo), e));
} else { if ($in(height, $g(P, "level_el"))) { $12 = $un($g($g(P, "level_el"), height), 2); lo = $12[0]; hi = $12[1];
e = $b.max(lo, $b.min(hi, e));
}
}
}
}
vh = $mul($mul(2, dist), tanh_);
$13 = $un(_extent(pts, caz, e), 4); ev = $13[0]; eh = $13[1]; cu = $13[2]; cr = $13[3];
$14 = $un(_basis([0, 0, 0], $b.tuple((($x) => { const $r = []; let x, $1; for ($1 of $it($x)) { x = $1; $r.push((-x)); } return $r; })(_u(caz, e)))), 3); _ = $14[0]; _ = $14[1]; up = $14[2];
head_u = _dot(tgt, up);
top_u = $b.max((($x) => { const $r = []; let h, $1; for ($1 of $it($x)) { h = $1; $r.push(_dot([$g(h, 0), $g(h, 1), ($g(h, 2) + 1.2)], up)); } return $r; })(heads));
if ((face_y != null)) { v_head = face_y;
} else { if (($T(group) || ((frac != null) && (frac < 0.4)))) { v_head = ($g(P, "wide_centre") - ($sub(head_u, cu) / vh));
v_head = $b.max(v_head, (0.31 + ($sub(top_u, head_u) / vh)));
} else { v_head = ((top_y != null) ? (top_y + ($sub(top_u, head_u) / vh)) : (_top_y(frac, size) + ($sub(top_u, head_u) / vh)));
}
}
return $D([["tx", $g(tgt, 0)], ["ty", $g(tgt, 1)], ["tz", $g(tgt, 2)], ["dist", dist], ["az", caz], ["el", e], ["fov", fov], ["roll", 0.0], ["sx", $mul((-side), ASPECT)], ["sy", (v_head - 0.5)]]);
 }, ["S", "subject", "t", "size", "height", "az", "fov", "side", "el", "face_y", "backing", "width", "world_az", "top_y"]);
_install_move = $f((cam, t0, move, amount, drift, roll, orbit, orbit_drift, pan, tilt, dolly, decay) => { let A, D, R, k, lr, n_sw, o, r, sgn, z; sgn = $g($D([["push", 1], ["pull", (-1)], ["orbit", (-1)], ["hold", 0]]), move);
amount = ((amount == null) ? $g($g(P, "amount"), move) : amount);
drift = ((drift == null) ? $g($g(P, "drift"), move) : drift);
_check_amount("amount", amount, (-0.9), 3.0);
_check_drift("drift", drift);
orbit = ((orbit == null) ? $m.get($g(P, "orbit"), move, 0.0) : orbit);
orbit_drift = ((orbit_drift == null) ? $m.get($g(P, "orbit_drift"), move, 0.0) : orbit_drift);
r = ((decay == null) ? $g(P, "decay") : decay);
k = ((dolly == null) ? $g(P, "shot_dolly") : dolly);
R = rig(cam);
A = ((move !== "orbit") ? _ls($mul(sgn, $b.abs(amount))) : _ls((-$b.abs(amount))));
D = ((move !== "hold") ? _ls(($mul(sgn, $b.abs(drift)) / 100.0)) : _ls((drift / 100.0)));
lr = (-math.log(r));
if (($T(A) && ($mul($b.abs(A), lr) > $b.abs(D)) && ((D === 0) || $eq((A > 0), (D > 0))))) { n_sw = ($T(D) ? (math.log(($mul($b.abs(A), lr) / $b.abs(D))) / lr) : 1000000000.0);
} else { n_sw = 0.0;
}
z = $f((tt) => { let n; n = $b.max(0.0, _fr(tt, t0));
if (($cmp(n, n_sw) <= 0)) { return ((-A) * Math.pow(r, n));
}
return (((-A) * Math.pow(r, n_sw)) + $mul(D, $sub(n, n_sw)));
 }, ["tt"]);
R.zoom(z, k);
if (($T(orbit) || $T(orbit_drift) || $T(roll) || $T(pan) || $T(tilt))) { o = $f((tt) => { let e, n; n = $b.max(0.0, _fr(tt, t0));
e = Math.pow(r, n);
return $D([["az", $add($mul((-orbit), e), $mul(orbit_drift, n))], ["roll", $mul(roll, n)], ["pan", $mul((-pan), e)], ["tilt", $mul((-tilt), e)]]);
 }, ["tt"]);
R.off(o);
}
 }, ["cam", "t0", "move", "amount", "drift", "roll", "orbit", "orbit_drift", "pan", "tilt", "dolly", "decay"]);
_cut = $f((S, t, v, subjects, kind, move = "push", amount = null, drift = null, roll = 0.0, orbit = null, orbit_drift = null, pan = 0.0, tilt = 0.0, dolly = null, decay = null, follow = null, lead = null, start = null, fg = null) => { let actor, cam, subs, $1; cam = ($1 = S, $ck($1.cut, $1, [t], [...$ent(v)]));
_install_move(cam, ((start == null) ? t : start), move, amount, drift, roll, orbit, orbit_drift, pan, tilt, dolly, decay);
subs = ($T($b.isinstance(subjects, [$b.list, $b.tuple])) ? subjects : [subjects]);
if ($T(follow)) { actor = $b.next((($x) => { const $r = []; let s, $1; for ($1 of $it($x)) { s = $1; if (!$T(_is_actor(s))) continue; $r.push(s); } return $r; })(subs));
$ck(_follow, null, [S, cam, actor, t], [["alpha", ((follow === true) ? $g(P, "follow_alpha") : $b.float(follow))], ["lead", lead]]);
}
cam.info = $D([["t", t], ["kind", kind], ["subjects", (($x) => { const $r = []; let s, $1; for ($1 of $it($x)) { s = $1; if (!$T(_is_actor(s))) continue; $r.push(s); } return $r; })(subs)], ["frame", v], ["fg", fg]]);
_check_clear(S, cam, t);
return cam;
 }, ["S", "t", "v", "subjects", "kind", "move", "amount", "drift", "roll", "orbit", "orbit_drift", "pan", "tilt", "dolly", "decay", "follow", "lead", "start", "fg"]);
shot = $f((S, t, subject, size = "medium", height = "chest", az = 0.0, move = "push", amount = null, drift = null, roll = 0.0, fov = null, side = 0.0, el = null, face_y = null, backing = false, width = null, world_az = false, orbit = null, orbit_drift = null, pan = 0.0, tilt = 0.0, dolly = null, decay = null, follow = null, lead = null, start = null, fg = null, pose_t = null, top_y = null) => { let v; v = frame(S, subject, ((pose_t == null) ? t : pose_t), size, height, az, fov, side, el, face_y, backing, width, world_az, top_y);
return _cut(S, t, v, subject, "shot", move, amount, drift, roll, orbit, orbit_drift, pan, tilt, dolly, decay, follow, lead, start, fg);
 }, ["S", "t", "subject", "size", "height", "az", "move", "amount", "drift", "roll", "fov", "side", "el", "face_y", "backing", "width", "world_az", "orbit", "orbit_drift", "pan", "tilt", "dolly", "decay", "follow", "lead", "start", "fg", "pose_t", "top_y"]);
ots = $f((...$a) => { const $k = $kw($a); let [S, t, subject, over, side, size, fov, height, move, amount, drift, $v, kw] = $bind($a, $k, ["S", "t", "subject", "over", "side", "size", "fov", "height", "move", "amount", "drift"], 11, false); if (side === undefined) side = "right"; if (size === undefined) size = 0.3; if (fov === undefined) fov = 55.0; if (height === undefined) height = null; if (move === undefined) move = "push"; if (amount === undefined) amount = null; if (drift === undefined) drift = null;let _, back, bo, caz, d, dist, el, ev, hs, hz, lat, over_head, pos, sgn, so, v, $1, $2, $3, $4; prepare(S);
$1 = null; hs = $1; over_head = $1;
$2 = $un(points(subject, t), 2); _ = $2[0]; hs = $2[1];
bo = over.bounds(t);
over_head = $g(bo, "head");
sgn = ((side === "right") ? 1 : (-1));
d = _norm([$sub($g(over_head, 0), $g(hs, 0)), $sub($g(over_head, 1), $g(hs, 1)), 0]);
lat = [$g(d, 1), (-$g(d, 0)), 0];
ev = 5.6;
dist = (ev / $mul($mul(size, 2), math.tan((math.radians(fov) / 2))));
so = math.hypot($sub($g(over_head, 0), $g(hs, 0)), $sub($g(over_head, 1), $g(hs, 1)));
back = $b.max(1.2, $sub(dist, so));
if (!((1.0 <= ($3 = $sub(dist, so))) && ($3 <= 4.5))) { $b.print($fmt("shots.ots WARNING: camera %.1f studs behind %s's head (wants 1.5-2.5); adjust size/fov", [$sub(dist, so), over.name], true));
}
hz = ((height == null) ? ($g(bo, "top") - 1.6) : height);
pos = [$sub($add($g(over_head, 0), $mul($g(d, 0), back)), $mul($mul($g(lat, 0), sgn), 0.9)), $sub($add($g(over_head, 1), $mul($g(d, 1), back)), $mul($mul($g(lat, 1), sgn), 0.9)), hz];
$4 = $un(_orbit_of(pos, hs), 3); dist = $4[0]; caz = $4[1]; el = $4[2];
v = $D([["tx", $g(hs, 0)], ["ty", $g(hs, 1)], ["tz", $g(hs, 2)], ["dist", dist], ["az", caz], ["el", el], ["fov", fov], ["roll", 0.0], ["sx", $mul((-$mul((-0.17), sgn)), ASPECT)], ["sy", (0.4 - 0.5)]]);
return $ck(_cut, null, [S, t, v, subject, "ots", move, amount, drift], [["fg", over], ...$ent(kw)]);
 }, ["S", "t", "subject", "over", "side", "size", "fov", "height", "move", "amount", "drift"], true);
_follow = $f((S, cam, actor, t0, alpha = 0.15, lead = null, wz = null, dead = null) => { let cache, k, off, sim, v0; lead = ((lead == null) ? $g(P, "follow_lead") : lead);
wz = ((wz == null) ? $g(P, "follow_z") : wz);
dead = ((dead == null) ? $g(P, "follow_dead") : dead);
k = ((-math.log((1 - alpha))) * 30.0);
cache = $D([]);
v0 = ($T($b.hasattr(cam, "info")) ? $g(cam.info, "frame") : null);
sim = $f(() => { let a, arr, c, dt, i, j, n, p, p0, prev, t_end, tt, vel, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10; prepare(S);
dt = (1 / 120.0);
t_end = (S.duration + 0.1);
for ($1 of $it(S.cuts)) { $2 = $un($1, 2); tt = $2[0]; c = $2[1]; if ((($cmp(tt, (t0 + 1e-06)) > 0) && (c !== cam))) { t_end = tt;
break;
}
}
p0 = $g(actor.bounds(t0), "head");
c = $b.list(p0);
vel = [0.0, 0.0];
arr = [];
n = ($b.int(($sub(t_end, t0) / dt)) + 2);
for ($3 of $it($b.range(n))) { i = $3; tt = $add(t0, $mul(i, dt));
p = (($mod(i, 2) === 0) ? $g(actor.bounds(tt), "head") : p);
prev = $b.list(c);
a = (1 - math.exp($mul((-k), dt)));
for ($4 of $it($b.range(3))) { j = $4; $5 = c; $6 = j; $s($5, $6, $iadd($g($5, $6), $mul(a, $sub($g(p, j), $g(c, j)))));
}
for ($7 of $it($b.range(2))) { j = $7; $8 = vel; $9 = j; $s($8, $9, $iadd($g($8, $9), $mul((1 - math.exp($mul((-6), dt))), (($sub($g(c, j), $g(prev, j)) / dt) - $g(vel, j)))));
}
$m.append(arr, [$sub($g(c, 0), $g(p0, 0)), $sub($g(c, 1), $g(p0, 1)), $sub($g(c, 2), $g(p0, 2)), $g(vel, 0), $g(vel, 1)]);
}
$10 = $un([arr, dt], 2); $s(cache, "arr", $10[0]); $s(cache, "dt", $10[1]);
 }, []);
off = $f((tt) => { let arr, b, dt, dx, dy, dz, ez, i, ld, ra, right, vr, vw, vx, vy, $1, $2, $3; if (($cmp(tt, t0) < 0)) { return $D([]);
}
if (!$in("arr", cache)) { sim();
}
$1 = $g(cache, "arr"); $2 = $g(cache, "dt"); arr = $1; dt = $2;
i = $b.min(($b.len(arr) - 1), $b.int(($sub(tt, t0) / dt)));
$3 = $un($g(arr, i), 5); dx = $3[0]; dy = $3[1]; dz = $3[2]; vx = $3[3]; vy = $3[4];
ez = $mul(math.copysign($b.max(0.0, ($b.abs(dz) - dead)), dz), wz);
b = cam.rig.base(tt);
ra = math.radians($g(b, "az"));
right = [(-math.cos(ra)), (-math.sin(ra))];
vr = $add($mul(vx, $g(right, 0)), $mul(vy, $g(right, 1)));
vw = $mul($mul($mul(2, $g(b, "dist")), math.tan((math.radians($g(b, "fov")) / 2))), ASPECT);
ld = $mul($mul(lead, vw), math.tanh((vr / 2.0)));
return $D([["dx", $add(dx, $mul(ld, $g(right, 0)))], ["dy", $add(dy, $mul(ld, $g(right, 1)))], ["dz", ez]]);
 }, ["tt"]);
rig(cam).off(off);
 }, ["S", "cam", "actor", "t0", "alpha", "lead", "wz", "dead"]);
_anchor = $f((cam, t, anchor, zfn) => { let ax, ay, c, sx, sy, uh, vh, $1, $2, $3, $4, $5, $6; if ((anchor == null)) { return null;
}
c = cam.ch;
$1 = $g(c, "sx").sample(t); $2 = $g(c, "sy").sample(t); sx = $1; sy = $2;
$3 = (0.5 - (sx / ASPECT)); $4 = (0.5 + sy); uh = $3; vh = $4;
$5 = $mul($sub($g(anchor, 0), uh), ASPECT); $6 = (-$sub($g(anchor, 1), vh)); ax = $5; ay = $6;
rig(cam).off($f((tt) => { return ($f((k) => { return $D([["shx", $mul(k, ax)], ["shy", $mul(k, ay)]]);
 }, ["k"]))((math.exp(zfn(tt)) - 1));
 }, ["tt"]));
 }, ["cam", "t", "anchor", "zfn"]);
punch = $f((cam, t, amount = null, frames = 10, style = "bell", dolly = 0.0, anchor = null) => { let A, end, prof, s, z; amount = ((amount == null) ? $g(P, "punch_amount") : amount);
_check_amount("amount", amount);
A = _ls(amount);
if (((style === "spring") && (_BE != null))) { z = $f((tt) => { let u, $1; u = $sub(tt, t);
return ((u <= 0) ? 0.0 : $mul(A, ($1 = _BE, $ck($1.bounce_ease, $1, [u], [["preset", "cam_punch"]]))));
 }, ["tt"]);
end = (t + 0.3);
} else { prof = _profile($g(P, "bell"));
s = ($b.len($g(P, "bell")) / $b.float(frames));
z = $f((tt) => { return $mul(A, prof($mul(_fr(tt, t), s)));
 }, ["tt"]);
end = $add(t, $mul(frames, F));
}
rig(cam).zoom(z, dolly);
_anchor(cam, t, anchor, z);
return end;
 }, ["cam", "t", "amount", "frames", "style", "dolly", "anchor"]);
shout = $f((cam, t, amount = null, antic = null, antic_fr = null, dolly = 0.0, profile = null, anchor = null) => { let A, B, R, n_a, pa, prof, sa, ta, z, zs, $1, $2, $3; amount = ((amount == null) ? $g(P, "shout_amount") : amount);
antic = ((antic == null) ? $g(P, "shout_antic") : antic);
_check_amount("amount", amount);
_check_amount("antic", antic, (-1e-09), 0.9);
n_a = ((antic_fr == null) ? $g(P, "shout_antic_fr") : antic_fr);
R = rig(cam);
prof = _profile(($T($1 = profile) ? $1 : $g(P, "shout")));
A = _ls(amount);
zs = [$f((tt) => { return $mul(A, prof(_fr(tt, t)));
 }, ["tt"])];
if ($T(antic)) { ta = $sub(t, $mul($add(n_a, $g(P, "shout_hold_fr")), F));
B = _ls((-antic));
pa = _profile($g(P, "shout_antic_vel"));
sa = ($b.len($g(P, "shout_antic_vel")) / $b.float(n_a));
$m.append(zs, $f((tt) => { return $mul(B, pa($mul(_fr(tt, ta), sa)));
 }, ["tt"]));
}
for ($2 of $it(zs)) { z = $2; R.zoom(z, dolly);
_anchor(cam, t, anchor, z);
}
return $add(t, $mul($b.len(($T($3 = profile) ? $3 : $g(P, "shout"))), F));
 }, ["cam", "t", "amount", "antic", "antic_fr", "dolly", "profile", "anchor"]);
kick = $f((cam, t, back = null, down = null, roll = null, frames = null, recover = null, decay = null, dolly = null) => { let K, R, c, dist, drop_el, k, nk, o, r, rec, shape, tr; back = ((back == null) ? $g(P, "kick_back") : back);
down = ((down == null) ? $g(P, "kick_down") : down);
roll = ((roll == null) ? $g(P, "kick_roll") : roll);
nk = ((frames == null) ? $g(P, "kick_fr") : frames);
rec = ((recover == null) ? $g(P, "kick_recover") : recover);
r = ((decay == null) ? $g(P, "kick_decay") : decay);
k = ((dolly == null) ? $g(P, "kick_dolly") : dolly);
_check_amount("back", back, (-0.9), 0.9);
K = _ls((-back));
tr = $g(P, "kick_tilt_recover");
c = cam.sample(t);
dist = math.dist($g(c, "pos"), $g(c, "target"));
drop_el = math.degrees(math.atan($mul($mul(down, 2), math.tan((math.radians($g(c, "fov")) / 2)))));
shape = $f((n) => { if ((n <= 0)) { return 0.0;
}
if (($cmp(n, nk) <= 0)) { return (n / nk);
}
return (1.0 - $mul(rec, (1 - Math.pow(r, $sub(n, nk)))));
 }, ["n"]);
R = rig(cam);
R.zoom($f((tt) => { return $mul(K, shape(_fr(tt, t)));
 }, ["tt"]), k);
o = $f((tt) => { let n, s; n = _fr(tt, t);
if ((n <= 0)) { return $D([]);
}
s = $b.min(1.0, (n / nk));
if (($cmp(n, nk) > 0)) { s = (1.0 - $mul(tr, (1 - Math.pow(r, $sub(n, nk)))));
}
return $D([["el", $mul((-drop_el), s)], ["roll", $mul(roll, s)]]);
 }, ["tt"]);
if (($T(down) || $T(roll))) { R.off(o);
}

return $add(t, $mul((nk + 11), F));
 }, ["cam", "t", "back", "down", "roll", "frames", "recover", "decay", "dolly"]);
slap = $f((cam, t, amount = null, dolly = 0.0, anchor = null) => { let A, n_in, pi, po, z, $1, $2; amount = ((amount == null) ? $g(P, "slap_amount") : amount);
_check_amount("amount", amount);
A = _ls(amount);
$1 = _profile($g(P, "slap_in")); $2 = _profile($g(P, "slap_out")); pi = $1; po = $2;
n_in = $b.len($g(P, "slap_in"));
z = $f((tt) => { let n; n = _fr(tt, t);
return $mul(A, $sub(pi(n), po($sub(n, n_in))));
 }, ["tt"]);
rig(cam).zoom(z, dolly);
_anchor(cam, t, anchor, z);
return $add(t, $mul((n_in + $b.len($g(P, "slap_out"))), F));
 }, ["cam", "t", "amount", "dolly", "anchor"]);
jolt = $f((cam, t, amount = null, back = null, dolly = 0.3) => { amount = ((amount == null) ? $g(P, "jolt_amount") : amount);
back = ((back == null) ? $g(P, "jolt_back") : back);
return $ck(kick, null, [cam, t], [["back", (-amount)], ["down", 0], ["roll", 0], ["frames", 2], ["recover", back], ["decay", 0.6], ["dolly", dolly]]);
 }, ["cam", "t", "amount", "back", "dolly"]);
counter = $f((cam, t, amount = (-0.045), dolly = 0.0) => { let A, z; A = _ls(amount);
if ((_BE == null)) { return punch(cam, t, amount);
}
z = $f((tt) => { let u, $1; u = $sub(tt, t);
return ((u <= 0) ? 0.0 : $mul(A, ($1 = _BE, $ck($1.bounce_ease, $1, [u], [["preset", "cam_counter"]]))));
 }, ["tt"]);
rig(cam).zoom(z, dolly);
return (t + 0.56);
 }, ["cam", "t", "amount", "dolly"]);
crash = $f((cam, t, amount = null, frames = null, dolly = 0.3, power = 2.0) => { let A, n; amount = ((amount == null) ? $g(P, "crash_amount") : amount);
_check_amount("amount", amount);
n = ((frames == null) ? $g(P, "crash_fr") : frames);
A = _ls(amount);
rig(cam).zoom($f((tt) => { return $mul(A, Math.pow($b.min(1.0, $b.max(0.0, (_fr(tt, t) / n))), power));
 }, ["tt"]), dolly);
return $add(t, $mul(n, F));
 }, ["cam", "t", "amount", "frames", "dolly", "power"]);
dutch = $f((cam, t, deg = 8.0, snap = true, frames = null, rate = null) => { let n; if ($T(snap)) { n = ((frames == null) ? $g(P, "dutch_fr") : frames);
rig(cam).off($f((tt) => { return $D([["roll", $mul(deg, anim.E.smooth($b.min(1.0, $b.max(0.0, (_fr(tt, t) / n)))))]]);
 }, ["tt"]));
return $add(t, $mul(n, F));
}
rate = ((rate == null) ? $g(P, "dutch_rate") : rate);
n = $b.abs((deg / rate));
rig(cam).off($f((tt) => { return $D([["roll", $mul(deg, $b.min(1.0, $b.max(0.0, (_fr(tt, t) / n))))]]);
 }, ["tt"]));
return $add(t, $mul(n, F));
 }, ["cam", "t", "deg", "snap", "frames", "rate"]);
jerk = $f((cam, t, x = 0.33, y = 0.0, frames = 1) => { let ang_x, ang_y, fov, hfov; fov = $g(cam.ch, "fov").sample(t);
hfov = math.degrees((2 * math.atan($mul(math.tan((math.radians(fov) / 2)), ASPECT))));
ang_x = math.degrees(math.atan($mul($mul(2, x), math.tan((math.radians(hfov) / 2)))));
ang_y = math.degrees(math.atan($mul($mul(2, y), math.tan((math.radians(fov) / 2)))));
rig(cam).off($f((tt) => { return ($f((s) => { return $D([["pan", $mul(ang_x, s)], ["tilt", $mul((-ang_y), s)]]);
 }, ["s"]))($b.min(1.0, $b.max(0.0, (_fr(tt, t) / frames))));
 }, ["tt"]));
return $add(t, $mul(frames, F));
 }, ["cam", "t", "x", "y", "frames"]);
shake = $f((cam, t0, t1, amp = null, vamp = null, seed = 7) => { let h, hi, hold, j, lo, n, o, rnd, sgn, steps, total, x, y, $1, $2, $3, $4, $5, $6, $7; $1 = $un(((amp == null) ? $g(P, "shake_x") : [$mul(amp, 0.1), amp]), 2); lo = $1[0]; hi = $1[1];
vamp = ((vamp == null) ? $g(P, "shake_y") : vamp);
rnd = random.Random(seed);
$2 = []; $3 = 0; $4 = rnd.choice([(-1), 1]); steps = $2; n = $3; sgn = $4;
total = _fr(t1, t0);
while (($cmp(n, total) < 0)) { hold = rnd.choice([1, 1, 2]);
$5 = $mul(sgn, rnd.uniform(lo, hi)); $6 = rnd.uniform((-vamp), vamp); x = $5; y = $6;
$m.append(steps, [n, x, y]);
for ($7 of $it($b.range(1, hold))) { h = $7; j = $mul($g(P, "shake_jitter"), hi);
$m.append(steps, [$add(n, h), $add(x, rnd.uniform((-j), j)), (y + ($mul(rnd.uniform((-j), j), vamp) / hi))]);
}
if (($cmp(rnd.random(), $g(P, "shake_flip")) < 0)) { sgn = (-sgn);
}
n = $iadd(n, hold);
}
o = $f((tt) => { let cur, n, s, $1; n = _fr(tt, t0);
if (((n < 0) || ($cmp(n, total) >= 0))) { return $D([]);
}
cur = $g(steps, 0);
for ($1 of $it(steps)) { s = $1; if (($cmp($g(s, 0), (n + 1e-06)) <= 0)) { cur = s;
}
}
return $D([["sx", $g(cur, 1)], ["sy", $g(cur, 2)]]);
 }, ["tt"]);
rig(cam).off(o);
return t1;
 }, ["cam", "t0", "t1", "amp", "vamp", "seed"]);
handheld = $f((cam, t0, t1 = 1000000000.0, roll = 1.0, period = 22, bob = 0.011) => { let o; o = $f((tt) => { let ph; if ((($cmp(tt, t0) < 0) || ($cmp(tt, t1) > 0))) { return $D([]);
}
ph = ($mul($mul(2, math.pi), _fr(tt, t0)) / period);
return $D([["roll", $mul(roll, math.sin(ph))], ["sy", $mul(bob, math.sin((ph + 1.3)))]]);
 }, ["tt"]);
rig(cam).off(o);
return t1;
 }, ["cam", "t0", "t1", "roll", "period", "bob"]);
on = $f((...$a) => { const $k = $kw($a); let [S, name, fn, actor, after, before, offset, first, args, kw] = $bind($a, $k, ["S", "name", "fn", "actor", "after", "before", "offset", "first"], 3, true); if (actor === undefined) actor = null; if (after === undefined) after = null; if (before === undefined) before = null; if (offset === undefined) offset = 0.0; if (first === undefined) first = false;let e, out, tt, $1; out = [];
for ($1 of $it(S.events(name))) { e = $1; tt = $add($g(e, "t"), offset);
if (((actor != null) && !$eq($g(e, "actor"), $b.getattr(actor, "name", actor)))) { continue;
}
if ((((after != null) && ($cmp(tt, after) < 0)) || ((before != null) && ($cmp(tt, before) > 0)))) { continue;
}
$m.append(out, $ck(fn, null, [S.camera_at(tt), tt, ...$it(args)], [...$ent(kw)]));
if ($T(first)) { break;
}
}
if (!$T(out)) { $b.print($fmt("shots.on WARNING: no '%s' event matched", name, false));
}
return out;
 }, ["S", "name", "fn", "actor", "after", "before", "offset", "first"], true);
whip = $f((...$a) => { const $k = $kw($a); let [S, t, subject, direction, peak, ramp, land, $v, shot_kw] = $bind($a, $k, ["S", "t", "subject", "direction", "peak", "ramp", "land"], 7, false); if (direction === undefined) direction = "auto"; if (peak === undefined) peak = null; if (ramp === undefined) ramp = null; if (land === undefined) land = null;let cam, depth, dx, dy, key, lprof, o_el, o_new, o_old, oc, old, prof, sg, subs, ts, u, v, w_new, w_old, $1, $2, $3, $4, $5, $6; peak = ((peak == null) ? $g(P, "whip_peak") : peak);
ramp = ((ramp == null) ? $g(P, "whip_ramp") : ramp);
land = ((land == null) ? $g(P, "whip_land") : land);
prepare(S);
old = S.camera_at((t - 0.0001));
oc = old.sample((t - 0.0001));
o_el = math.degrees(math.asin($b.max((-1), $b.min(1, ($sub($g($g(oc, "pos"), 2), $g($g(oc, "target"), 2)) / $b.max(1e-06, math.dist($g(oc, "pos"), $g(oc, "target"))))))));
if ((direction === "auto")) { subs = ($T($b.isinstance(subject, [$b.list, $b.tuple])) ? subject : [subject]);
$1 = $un(project(oc, $g(points($g(subs, 0), t), 1)), 3); u = $1[0]; v = $1[1]; depth = $1[2];
$2 = $mul((u - 0.5), ASPECT); $3 = (0.5 - v); dx = $2; dy = $3;
if ((depth <= 0)) { $4 = 1.0; $5 = 0.0; dx = $4; dy = $5;
}
if (($b.abs(dy) > ($b.abs(dx) * 1.5))) { direction = ((dy > 0) ? "up" : "down");
} else { direction = ((dx >= 0) ? "right" : "left");
}
}
if (((direction === "up") && (o_el < 20))) { direction = "right";
$b.print($fmt("shots.whip: old camera looks %s (el %.0f): whipping right instead of up (no sky frames)", [((o_el < 0) ? "up" : "level"), o_el], true));
}
$6 = $un($g($D([["up", ["tilt", 1]], ["down", ["tilt", (-1)]], ["right", ["pan", (-1)]], ["left", ["pan", 1]]]), direction), 2); key = $6[0]; sg = $6[1];
w_old = $mul(peak, $g(oc, "fov"));
prof = _profile(ramp);
ts = $sub(t, $mul(($b.len(ramp) + 1), F));
o_old = $f((tt) => { if ((($cmp(tt, t) >= 0) || ($cmp(tt, ts) <= 0))) { return $D([]);
}
return $D([[key, $mul($mul($mul(sg, w_old), $b.sum(ramp)), prof(_fr(tt, ts)))]]);
 }, ["tt"]);
rig(old).off(o_old);
cam = $ck(shot, null, [S, t, subject], [...$ent(shot_kw)]);
w_new = $mul(peak, $g(cam.sample(t), "fov"));
lprof = _profile(land);
o_new = $f((tt) => { let n; n = _fr(tt, t);
if ((n >= $b.len(land))) { return $D([]);
}
return $D([[key, $mul($mul($mul((-sg), w_new), $b.sum(land)), (1 - lprof($b.max(0.0, n))))]]);
 }, ["tt"]);
rig(cam).off(o_new);
$s(cam.info, "whip", direction);
return cam;
 }, ["S", "t", "subject", "direction", "peak", "ramp", "land"], true);
_orbit_of = $f((pos, target) => { let az, d, dist, el, $1; d = (($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($sub($g(pos, i), $g(target, i))); } return $r; })($b.range(3));
dist = ($T($1 = math.sqrt($b.sum((($x) => { const $r = []; let x, $1; for ($1 of $it($x)) { x = $1; $r.push($mul(x, x)); } return $r; })(d)))) ? $1 : 1e-06);
el = math.degrees(math.asin($b.max((-1), $b.min(1, ($g(d, 2) / dist)))));
az = math.degrees(math.atan2((-$g(d, 0)), $g(d, 1)));
return [dist, az, el];
 }, ["pos", "target"]);
fly = $f((...$a) => { const $k = $kw($a); let [S, t, from_actor, to_actor, frames, side, $v, shot_kw] = $bind($a, $k, ["S", "t", "from_actor", "to_actor", "frames", "side"], 6, false); if (frames === undefined) frames = null; if (side === undefined) side = null;let B, H, L, L0, P0, a, a_from, a_rel0, ap, az, az_arr, az_w0, az_w1, cam, d_az, dd, dist, e, el, el0, el1, end, fov_w, fv, i, k, keys, n, n_ap, n_rel, n_w, oc, pos, prev_az, q, r, rel, rl, s, sap, sg, shot_kw2, sl, sx, sy, t1, t_r, t_w, tg, tt, u, v_end, wrap, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11; prepare(S);
oc = S.camera_at((t - 0.0001)).sample((t - 0.0001));
for ($1 of $it(["amount", "orbit", "pan", "tilt"])) { k = $1; $m.setdefault(shot_kw, k, 0.0);
}
P0 = $g(oc, "pos");
H = $g(to_actor.bounds(t), "head");
v_end = $ck(frame, null, [S, to_actor, t], [...$ent((($x) => { const $r = $D(); let k, $1; for ($1 of $it($x)) { k = $1; if (!$in(k, shot_kw)) continue; $r.set(k, $g(shot_kw, k)); } return $r; })(["size", "height", "az", "fov", "side", "el", "face_y", "backing", "world_az", "top_y"]))]);
az_arr = $g(v_end, "az");
a_from = math.degrees(math.atan2((-$sub($g(P0, 0), $g(H, 0))), $sub($g(P0, 1), $g(H, 1))));
dd = ($mod(($sub(a_from, az_arr) + 540), 360) - 180);
if (((side != null) && ($b.abs(dd) > 150))) { dd = $mul($b.abs(dd), ((side === "left") ? 1 : (-1)));
}
sg = ((dd >= 0) ? 1 : (-1));
az_w0 = $add(az_arr, dd);
wrap = $b.min($g(P, "fly_wrap_deg"), $b.max(0.0, ($b.abs(dd) - 45.0)));
az_w1 = $sub(az_w0, $mul(sg, wrap));
$2 = $un($g(P, "fly_wrap_el"), 2); el0 = $2[0]; el1 = $2[1];
r = $g(P, "fly_r");
B = $b.tuple((($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($add($g(H, i), $mul(r, $g(_u(az_w0, el0), i)))); } return $r; })($b.range(3)));
B = [$g(B, 0), $g(B, 1), $add($g(B, 2), $g(P, "fly_lift"))];
L = math.dist(P0, B);
n_ap = ($b.len($g(P, "fly_approach")) + $b.max(0, math.ceil(($sub(L, $g(P, "fly_max_len")) / 4.0))));
if ((n_ap > $b.len($g(P, "fly_approach")))) { $b.print($fmt("shots.fly: approach %.1f studs > %.0f: %d approach frames (start the fly from a medium)", [L, $g(P, "fly_max_len"), n_ap], true));
}
ap = _profile($g(P, "fly_approach"));
sap = ($b.len($g(P, "fly_approach")) / $b.float(n_ap));
n_w = $g(P, "fly_wrap_fr");
rel = $g(P, "fly_release");
n_rel = $g(P, "fly_settle_fr");
$3 = $add(t, $mul(n_ap, F)); $4 = $add(t, $mul($add(n_ap, n_w), F)); t_w = $3; t_r = $4;
t1 = $add(t_r, $mul(n_rel, F));
shot_kw2 = $D([...$ent(shot_kw), ...[]]);
cam = $ck(shot, null, [S, t, to_actor], [["start", t_r], ...$ent(shot_kw2)]);
end = $D([...$ent((($x) => { const $r = []; let k, $1; for ($1 of $it($x)) { k = $1; $r.push([k, $g(cam.ch, k).sample(t1)]); } return $r; })(cam.NAMES)), ...[]]);
L0 = $g(oc, "target");
fov_w = $g(P, "fly_fov");
keys = [];
for ($5 of $it($b.range(($b.int($mul(n_ap, 2)) + 1)))) { i = $5; n = (i / 2.0);
s = ap($mul(n, sap));
pos = $b.tuple((($x) => { const $r = []; let j, $1; for ($1 of $it($x)) { j = $1; $r.push($add($g(P0, j), $mul($sub($g(B, j), $g(P0, j)), s))); } return $r; })($b.range(3)));
sl = anim.E.smooth($b.min(1.0, (n / n_ap)));
tg = $b.tuple((($x) => { const $r = []; let j, $1; for ($1 of $it($x)) { j = $1; $r.push($add($g(L0, j), $mul($sub($g(H, j), $g(L0, j)), sl))); } return $r; })($b.range(3)));
$m.append(keys, [$add(t, $mul(n, F)), pos, tg, $add($g(oc, "fov"), $mul($sub(fov_w, $g(oc, "fov")), sl)), $mul($g(oc, "roll"), (1 - sl)), $mul($g(oc, "sx"), (1 - sl)), $mul($g(oc, "sy"), (1 - sl))]);
}
for ($6 of $it($b.range(1, ($mul(n_w, 2) + 1)))) { i = $6; n = (i / 2.0);
a = (az_w0 - ($mul($mul(sg, wrap), n) / n_w));
e = (el0 + ($mul($sub(el1, el0), n) / n_w));
u = _u(a, e);
pos = [$add($g(H, 0), $mul(r, $g(u, 0))), $add($g(H, 1), $mul(r, $g(u, 1))), $add($add($g(H, 2), $mul($g(P, "fly_lift"), (1 - (n / n_w)))), $mul(r, $g(u, 2)))];
$m.append(keys, [$add(t_w, $mul(n, F)), pos, H, fov_w, 0.0, 0.0, 0.0]);
}
a_rel0 = az_w1;
d_az = ($mod(($sub(az_arr, a_rel0) + 540), 360) - 180);
for ($7 of $it($b.range(1, ($mul(n_rel, 2) + 1)))) { i = $7; n = (i / 2.0);
q = (($cmp(i, $mul(n_rel, 2)) < 0) ? (1 - Math.pow(rel, n)) : 1.0);
a = $add(a_rel0, $mul(d_az, q));
e = $add(el1, $mul($sub($g(end, "el"), el1), q));
dist = $add(r, $mul($sub($g(end, "dist"), r), q));
tg = [$add($g(H, 0), $mul($sub($g(end, "tx"), $g(H, 0)), q)), $add($g(H, 1), $mul($sub($g(end, "ty"), $g(H, 1)), q)), $add($g(H, 2), $mul($sub($g(end, "tz"), $g(H, 2)), q))];
u = _u(a, e);
pos = $b.tuple((($x) => { const $r = []; let j, $1; for ($1 of $it($x)) { j = $1; $r.push($add($g(tg, j), $mul(dist, $g(u, j)))); } return $r; })($b.range(3)));
$m.append(keys, [$add(t_r, $mul(n, F)), pos, tg, $add(fov_w, $mul($sub($g(end, "fov"), fov_w), q)), 0.0, $mul($g(end, "sx"), q), $mul($g(end, "sy"), q)]);
}
prev_az = null;
for ($8 of $it(keys)) { $9 = $un($8, 7); tt = $9[0]; pos = $9[1]; tg = $9[2]; fv = $9[3]; rl = $9[4]; sx = $9[5]; sy = $9[6]; $10 = $un(_orbit_of(pos, tg), 3); dist = $10[0]; az = $10[1]; el = $10[2];
if ((prev_az != null)) { az = $add(prev_az, ($mod(($sub(az, prev_az) + 180), 360) - 180));
}
prev_az = az;
($11 = cam, $ck($11.key, $11, [tt, "linear"], [["tx", $g(tg, 0)], ["ty", $g(tg, 1)], ["tz", $g(tg, 2)], ["dist", dist], ["az", az], ["el", el], ["fov", fv], ["roll", rl], ["sx", sx], ["sy", sy]]));
}
$m.update(cam.info, $D([["kind", "fly"], ["caption_t", $add(t, $mul(7, F))], ["reveal_t", $add(t, $mul($add(n_ap, n_w), F))], ["end_t", t1]]));
return cam;
 }, ["S", "t", "from_actor", "to_actor", "frames", "side"], true);
_check_clear = $f((S, cam, t) => { let p, pos, sx, sy, sz, x, y, z, $1, $2, $3, $4, $5; pos = $g(cam.sample(t), "pos");
for ($1 of $it(S.props)) { p = $1; if ((($m.get(p, "kind", "box") !== "box") || !$in("size", p))) { continue;
}
$2 = $un([$g(p, "pos"), $g(p, "size")], 2); $3 = $un($2[0], 3); x = $3[0]; y = $3[1]; z = $3[2]; $4 = $un($2[1], 3); sx = $4[0]; sy = $4[1]; sz = $4[2];
if ((($b.abs($sub($g(pos, 0), x)) < ((sx / 2) + 0.5)) && ($b.abs($sub($g(pos, 1), y)) < ((sy / 2) + 0.5)) && (($cmp((z - 0.5), ($5 = $g(pos, 2))) < 0) && ($cmp($5, ($add(z, sz) + 0.5)) < 0)))) { $b.print($fmt("shots.py WARNING: camera at t=%.2f is inside prop at %s", [t, [x, y]], true));
}
}
 }, ["S", "cam", "t"]);
_sky = $f((S, c, nx = 9, ny = 16) => { let a, b, boxes, d, f, hi, hit, i, j, k, lo, p, r, sky, sx, sy, sz, t0, t1, th, up, x, xh, y, yh, z, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17; $1 = $un(_basis($g(c, "pos"), $g(c, "target"), $g(c, "roll")), 3); f = $1[0]; r = $1[1]; up = $1[2];
th = math.tan((math.radians($g(c, "fov")) / 2));
sky = 0;
boxes = (($x) => { const $r = []; let p, $1; for ($1 of $it($x)) { p = $1; if (!$in("size", p)) continue; $r.push(p); } return $r; })(S.props);
for ($2 of $it($b.range(nx))) { i = $2; for ($3 of $it($b.range(ny))) { j = $3; xh = $add($mul((((i + 0.5) / nx) - 0.5), ASPECT), $g(c, "sx"));
yh = ((0.5 - ((j + 0.5) / ny)) + $g(c, "sy"));
d = $b.tuple((($x) => { const $r = []; let k, $1; for ($1 of $it($x)) { k = $1; $r.push($add($g(f, k), $mul($mul(2, th), $add($mul(xh, $g(r, k)), $mul(yh, $g(up, k)))))); } return $r; })($b.range(3)));
if (($g(d, 2) <= 0)) { continue;
}
hit = false;
for ($4 of $it(boxes)) { p = $4; $5 = $un([$g(p, "pos"), $g(p, "size")], 2); $6 = $un($5[0], 3); x = $6[0]; y = $6[1]; z = $6[2]; $7 = $un($5[1], 3); sx = $7[0]; sy = $7[1]; sz = $7[2];
lo = [(x - (sx / 2)), (y - (sy / 2)), z];
hi = [(x + (sx / 2)), (y + (sy / 2)), $add(z, sz)];
$8 = 0.0; $9 = 1000000000.0; t0 = $8; t1 = $9;
for ($10 of $it($b.range(3))) { k = $10; if (($b.abs($g(d, k)) < 1e-09)) { if (!(($cmp($g(lo, k), ($11 = $g($g(c, "pos"), k))) <= 0) && ($cmp($11, $g(hi, k)) <= 0))) { $12 = 1; $13 = 0; t0 = $12; t1 = $13;
}
continue;
}
$14 = ($sub($g(lo, k), $g($g(c, "pos"), k)) / $g(d, k)); $15 = ($sub($g(hi, k), $g($g(c, "pos"), k)) / $g(d, k)); a = $14; b = $15;
$16 = $b.max(t0, $b.min(a, b)); $17 = $b.min(t1, $b.max(a, b)); t0 = $16; t1 = $17;
}
if (($cmp(t0, t1) <= 0)) { hit = true;
break;
}
}
sky = $iadd(sky, !$T(hit));
}
}
return (sky / $b.float($mul(nx, ny)));
 }, ["S", "c", "nx", "ny"]);
check = $f((S, fps = 30, verbose = true) => { let _, a, ang, b, c, cam, cov, f, fg, fmt, fr, hd, hi_b, hu, hv, i, info, inframe, key_shot, kind, lo_b, lst, n, names, o, out, pr, prev, pts, runs, seg, sk, st, stats, subs, t, tp, tu, tv, u0, u1, v0, v1, vals, who, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21; prepare(S);
n = $b.int($b.round($mul(S.duration, fps)));
$1 = $D([]); $2 = $D([]); runs = $1; stats = $2;
prev = null;
$3 = $un($g(P, "caption_band"), 2); lo_b = $3[0]; hi_b = $3[1];
for ($4 of $it($b.range(n))) { i = $4; t = (i / $b.float(fps));
cam = S.camera_at(t);
c = cam.sample(t);
info = ($T($5 = $b.getattr(cam, "info", $D([]))) ? $5 : $D([]));
subs = ($T($6 = $m.get(info, "subjects")) ? $6 : (($x) => { const $r = []; let a, $1; for ($1 of $it($x)) { a = $1; if (!$T(a.visible_at(t))) continue; $r.push(a); } return $r; })(S.actors));
key_shot = $b.id(cam);
st = $m.setdefault(stats, key_shot, $D([["f0", (i + 1)], ["kind", $m.get(info, "kind", "?")], ["tops", []], ["names", (($x) => { const $r = []; let s, $1; for ($1 of $it($x)) { s = $1; $r.push(s.name); } return $r; })(subs)]]));
inframe = 0;
for ($7 of $it(subs)) { a = $7; if (!$T(a.visible_at(t))) { continue;
}
b = a.bounds(t);
$8 = $un(project(c, $g(b, "head")), 3); hu = $8[0]; hv = $8[1]; hd = $8[2];
$9 = $un(project(c, [$g($g(b, "head"), 0), $g($g(b, "head"), 1), $g(b, "top")]), 3); tu = $9[0]; tv = $9[1]; _ = $9[2];
if (((hd > 0) && ((0 <= hu) && (hu <= 1)) && ((0 <= hv) && (hv <= 1)))) { inframe = (inframe + 1);
$m.append($g(st, "tops"), tv);
if (($cmp(tv, hi_b) < 0)) { $m.append($m.setdefault(runs, ["band", a.name], []), [(i + 1), tv]);
}
} else { $m.append($m.setdefault(runs, ["out", a.name], []), [(i + 1), hv]);
}
}
if (($T(subs) && !$T(inframe))) { $m.append($m.setdefault(runs, ["empty", ""], []), [(i + 1), 0]);
}
$10 = $un(_basis($g(c, "pos"), $g(c, "target")), 3); f = $10[0]; _ = $10[1]; _ = $10[2];
if (((prev != null) && ($g(prev, 0) === cam))) { ang = math.degrees(math.acos($b.max((-1), $b.min(1, _dot(f, $g(prev, 1))))));
if (($cmp(ang, $g(P, "max_turn")) > 0)) { $m.append($m.setdefault(runs, ["turn", ""], []), [(i + 1), ang]);
}
}
prev = [cam, f];
if (($mod(i, 3) === 0)) { sk = _sky(S, c);
if (($cmp(sk, $g(P, "max_sky")) > 0)) { $m.append($m.setdefault(runs, ["sky", ""], []), [(i + 1), sk]);
}
}
fg = $m.get(info, "fg");
if (((fg != null) && $T(_is_actor(fg)))) { $11 = $un(points(fg, t), 2); pts = $11[0]; _ = $11[1];
pr = (($x) => { const $r = []; let p, $1; for ($1 of $it($x)) { p = $1; $r.push(project(c, p)); } return $r; })(pts);
pr = (($x) => { const $r = []; let p, $1; for ($1 of $it($x)) { p = $1; if (!($g(p, 2) > 0)) continue; $r.push(p); } return $r; })(pr);
if ($T(pr)) { $12 = $b.max(0, $b.min((($x) => { const $r = []; let p, $1; for ($1 of $it($x)) { p = $1; $r.push($g(p, 0)); } return $r; })(pr))); $13 = $b.min(1, $b.max((($x) => { const $r = []; let p, $1; for ($1 of $it($x)) { p = $1; $r.push($g(p, 0)); } return $r; })(pr))); u0 = $12; u1 = $13;
$14 = $b.max(0, $b.min((($x) => { const $r = []; let p, $1; for ($1 of $it($x)) { p = $1; $r.push($g(p, 1)); } return $r; })(pr))); $15 = $b.min(1, $b.max((($x) => { const $r = []; let p, $1; for ($1 of $it($x)) { p = $1; $r.push($g(p, 1)); } return $r; })(pr))); v0 = $14; v1 = $15;
cov = $mul($b.max(0, $sub(u1, u0)), $b.max(0, $sub(v1, v0)));
} else { cov = 0;
}
if (((cov < 0.12) || (cov > 0.6))) { $m.append($m.setdefault(runs, ["fg", fg.name], []), [(i + 1), cov]);
}
}
}
out = [];
names = $D([["band", "head top in/above the caption band"], ["out", "out of frame"], ["empty", "no subject in frame"], ["turn", $fmt("camera turns > %d deg/fr", $g(P, "max_turn"), false)], ["sky", $fmt("open sky > %d %%", $mul($g(P, "max_sky"), 100), false)], ["fg", "foreground coverage outside 12-60 %"]]);
for ($16 of $it($m.items(runs))) { $17 = $un($16, 2); $18 = $un($17[0], 2); kind = $18[0]; who = $18[1]; lst = $17[1]; seg = [$g(lst, 0)];
for ($19 of $it($add($sl(lst, 1, null, null), [[null, null]]))) { fr = $19; if ((($g(fr, 0) != null) && ($cmp($sub($g(fr, 0), $g($g(seg, (-1)), 0)), ((kind === "sky") ? 3 : 1)) <= 0))) { $m.append(seg, fr);
continue;
}
vals = (($x) => { const $r = []; let _, v, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); _ = $2[0]; v = $2[1]; $r.push(v); } return $r; })(seg);
fmt = ($in(kind, ["band", "sky", "fg"]) ? $fmt("%.0f-%.0f %%", [$mul(100, $b.min(vals)), $mul(100, $b.max(vals))], true) : ((kind === "turn") ? $fmt("%.0f deg/fr", $b.max(vals), false) : ""));
$m.append(out, [kind, $g($g(seg, 0), 0), $g($g(seg, (-1)), 0), $fmt("f%d-%d %s %s %s", [$g($g(seg, 0), 0), $g($g(seg, (-1)), 0), who, $g(names, kind), fmt], true)]);
if (($g(fr, 0) != null)) { seg = [fr];
}
}
}
$m.sort(out, $f((x) => { return $g(x, 1);
 }, ["x"]), false);
if ($T(verbose)) { for ($20 of $it(out)) { o = $20; $b.print("check:", $g(o, 3));
}
for ($21 of $it($ck($b.sorted, null, [$m.values(stats)], [["key", $f((s) => { return $g(s, "f0");
 }, ["s"])]]))) { st = $21; if ($T($g(st, "tops"))) { tp = $b.sorted($g(st, "tops"));
$b.print($fmt("check: shot f%d %-5s %-12s head top %2.0f-%2.0f %% (median %2.0f)", [$g(st, "f0"), $g(st, "kind"), $m.join(",", $g(st, "names")), $mul(100, $g(tp, 0)), $mul(100, $g(tp, (-1))), $mul(100, $g(tp, Math.floor($b.len(tp) / 2)))], true));
}
}
}
check.stats = stats;
return out;
 }, ["S", "fps", "verbose"]);
});
$modulo("plan_story", ($M) => { let A, AUTO, B, BELLY, C, CHEAT, F, FL, FPS, GIRTH_AT, HERE, J, Plan, SI, U, W, _at, _auto_shots, _blocked, _contact, _depth_at, _fly_layer, _norm, _sink_layer, _turkey_keys, _words, add_followers, add_turkeys, anim, backwards, bug_to, build_beat, bus_pass, crowd, drop_from, fall_now, fly_to, frames_of, girth_to, hold_item, json, load, math, os, propinfo, re, reach_down, setinfo, sink_to, slide, straighten, sys;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get A() { return A; }, set A(v) { A = v; }, get AUTO() { return AUTO; }, set AUTO(v) { AUTO = v; }, get B() { return B; }, set B(v) { B = v; }, get BELLY() { return BELLY; }, set BELLY(v) { BELLY = v; }, get C() { return C; }, set C(v) { C = v; }, get CHEAT() { return CHEAT; }, set CHEAT(v) { CHEAT = v; }, get F() { return F; }, set F(v) { F = v; }, get FL() { return FL; }, set FL(v) { FL = v; }, get FPS() { return FPS; }, set FPS(v) { FPS = v; }, get GIRTH_AT() { return GIRTH_AT; }, set GIRTH_AT(v) { GIRTH_AT = v; }, get HERE() { return HERE; }, set HERE(v) { HERE = v; }, get J() { return J; }, set J(v) { J = v; }, get Plan() { return Plan; }, set Plan(v) { Plan = v; }, get SI() { return SI; }, set SI(v) { SI = v; }, get U() { return U; }, set U(v) { U = v; }, get W() { return W; }, set W(v) { W = v; }, get _at() { return _at; }, set _at(v) { _at = v; }, get _auto_shots() { return _auto_shots; }, set _auto_shots(v) { _auto_shots = v; }, get _blocked() { return _blocked; }, set _blocked(v) { _blocked = v; }, get _contact() { return _contact; }, set _contact(v) { _contact = v; }, get _depth_at() { return _depth_at; }, set _depth_at(v) { _depth_at = v; }, get _fly_layer() { return _fly_layer; }, set _fly_layer(v) { _fly_layer = v; }, get _norm() { return _norm; }, set _norm(v) { _norm = v; }, get _sink_layer() { return _sink_layer; }, set _sink_layer(v) { _sink_layer = v; }, get _turkey_keys() { return _turkey_keys; }, set _turkey_keys(v) { _turkey_keys = v; }, get _words() { return _words; }, set _words(v) { _words = v; }, get add_followers() { return add_followers; }, set add_followers(v) { add_followers = v; }, get add_turkeys() { return add_turkeys; }, set add_turkeys(v) { add_turkeys = v; }, get anim() { return anim; }, set anim(v) { anim = v; }, get backwards() { return backwards; }, set backwards(v) { backwards = v; }, get bug_to() { return bug_to; }, set bug_to(v) { bug_to = v; }, get build_beat() { return build_beat; }, set build_beat(v) { build_beat = v; }, get bus_pass() { return bus_pass; }, set bus_pass(v) { bus_pass = v; }, get crowd() { return crowd; }, set crowd(v) { crowd = v; }, get drop_from() { return drop_from; }, set drop_from(v) { drop_from = v; }, get fall_now() { return fall_now; }, set fall_now(v) { fall_now = v; }, get fly_to() { return fly_to; }, set fly_to(v) { fly_to = v; }, get frames_of() { return frames_of; }, set frames_of(v) { frames_of = v; }, get girth_to() { return girth_to; }, set girth_to(v) { girth_to = v; }, get hold_item() { return hold_item; }, set hold_item(v) { hold_item = v; }, get json() { return json; }, set json(v) { json = v; }, get load() { return load; }, set load(v) { load = v; }, get math() { return math; }, set math(v) { math = v; }, get os() { return os; }, set os(v) { os = v; }, get propinfo() { return propinfo; }, set propinfo(v) { propinfo = v; }, get re() { return re; }, set re(v) { re = v; }, get reach_down() { return reach_down; }, set reach_down(v) { reach_down = v; }, get setinfo() { return setinfo; }, set setinfo(v) { setinfo = v; }, get sink_to() { return sink_to; }, set sink_to(v) { sink_to = v; }, get slide() { return slide; }, set slide(v) { slide = v; }, get straighten() { return straighten; }, set straighten(v) { straighten = v; }, get sys() { return sys; }, set sys(v) { sys = v; }, }));
json = $imp("json");
math = $imp("math");
os = $imp("os");
re = $imp("re");
sys = $imp("sys");
HERE = os.path.dirname(os.path.abspath("/bounce/tools/plan_story.py"));
B = os.path.dirname(HERE);
anim = $imp("anim");
W = $imp("walk");
J = $imp("jump");
FL = $imp("fall");
SI = $imp("sit");
A = $imp("act");
C = $imp("shots");
crowd = $imp("crowd");
setinfo = $imp("setinfo");
propinfo = $imp("propinfo");
U = $imp("use");
F = anim.F30;
FPS = 24;
AUTO = [["medium", "chest", 20], ["wide", "chest", (-35)], ["close", "chest", 10], ["medium", "high", 55], ["medium", "ground", (-50)], ["wide", "high", 120], ["close", "chest", (-25)]];
_words = $f((text) => { return (($x) => { const $r = []; let w, $1; for ($1 of $it($x)) { w = $1; if (!$T($m.strip(w))) continue; $r.push(w); } return $r; })($m.split(text));
 }, ["text"]);
_norm = $f((w) => { return re.sub("[^a-z0-9']", "", $m.lower(w));
 }, ["w"]);
{ class $C { constructor(...a) { this.__init__?.(...a); } }
$C.prototype.__init__ = $f(function (clip) { const self = this; let tp; self.clip = clip;
self.p = json.load($ck($b.open, null, [$m.join(os.path, clip, "plan.json")], [["encoding", "utf8"]]));
tp = $m.join(os.path, clip, "timings.json");
self.tm = ($T(os.path.exists(tp)) ? json.load($b.open(tp)) : null);
self._time_beats();
 }, ["clip"]);
$C.prototype._time_beats = $f(function () { const self = this; let b, beats, bw, dur, i, j, k, t0, t1, times, w, words, $1, $2, $3, $4, $5, $6, $7; beats = $g(self.p, "beats");
if ($T(self.tm)) { $1 = $g(self.tm, "words"); $2 = $g(self.tm, "times"); words = $1; times = $2;
dur = $g(self.tm, "duration");
} else { words = (($x) => { const $r = []; let b, w, $1, $2; for ($1 of $it($x)) { b = $1;for ($2 of $it(_words($g(b, "text")))) { w = $2; $r.push(w); } } return $r; })(beats);
times = (($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push([(i / 2.6), ((i + 1) / 2.6)]); } return $r; })($b.range($b.len(words)));
dur = (($b.len(words) / 2.6) + 0.5);
}
k = 0;
for ($3 of $it(beats)) { b = $3; bw = _words($g(b, "text"));
$s(b, "_wt", []);
for ($4 of $it(bw)) { w = $4; j = k;
while ((($cmp(j, $b.min($b.len(words), (k + 4))) < 0) && !$eq(_norm($g(words, j)), _norm(w)))) { j = (j + 1);
}
if (((j >= $b.len(words)) || !$eq(_norm($g(words, j)), _norm(w)))) { j = $b.min(k, ($b.len(words) - 1));
}
$m.append($g(b, "_wt"), $g($g(times, j), 0));
k = (j + 1);
}
}
for ($5 of $it($b.enumerate(beats))) { $6 = $un($5, 2); i = $6[0]; b = $6[1]; t0 = ((i === 0) ? 0.0 : $g($g(b, "_wt"), 0));
t1 = (((i + 1) < $b.len(beats)) ? $g($g($g(beats, (i + 1)), "_wt"), 0) : dur);
$7 = $un([t0, t1], 2); $s(b, "_t0", $7[0]); $s(b, "_t1", $7[1]);
}
self.duration = dur;
 }, []);
$C.prototype.segments = $f(function () { const self = this; return (($x) => { const $r = []; let b, i, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); i = $2[0]; b = $2[1]; $r.push([$fmt("b%02d", i, false), $g(b, "_t0"), $g(b, "_t1"), $m.get(b, "set", "baseplate"), null]); } return $r; })($b.enumerate($g(self.p, "beats")));
 }, []);
Plan = $class($C); }
frames_of = $f((t0, t1) => { return [$b.int($b.round($mul(t0, FPS))), $b.int($b.round($mul(t1, FPS)))];
 }, ["t0", "t1"]);
_at = $f((b, v, T0) => { let i, m, off; if ($T($b.isinstance(v, [$b.int, $b.float]))) { return $b.max(0.0, $add($sub($g(b, "_t0"), T0), v));
}
m = re.match("w(\\d+)\\s*([+-]\\s*[\\d.]+)?$", $m.strip($b.str(v)));
if (!$T(m)) { return $b.max(0.0, $sub($g(b, "_t0"), T0));
}
i = $b.min($b.int($m.group(m, 1)), ($b.len($g(b, "_wt")) - 1));
off = ($T($m.group(m, 2)) ? $b.float($m.replace($m.group(m, 2), " ", "")) : 0.0);
return $b.max(0.0, $add($sub($g($g(b, "_wt"), i), T0), off));
 }, ["b", "v", "T0"]);
fall_now = $f((S, a, t, face = "love", direction = 1) => { let t0, $1; t0 = $sub(t, $mul(5, F));
if ($T(face)) { a.face($sub(t0, F), face);
}
W.release(a, $sub(t0, F));
($1 = FL, $ck($1.trip_fall, $1, [a, t0], [["direction", direction], ["scene", S]]));
 }, ["S", "a", "t", "face", "direction"]);
drop_from = $f((a, s, e, h) => { let fn; fn = a.layer($f((actor, t) => { let u; if (($cmp(t, s) <= 0)) { return $D([["root.z", h]]);
}
if (($cmp(t, e) >= 0)) { return $D([]);
}
u = ($sub(t, s) / $sub(e, s));
return $D([["root.z", $mul(h, (1 - $mul(u, u)))]]);
 }, ["actor", "t"]));
 }, ["a", "s", "e", "h"]);
slide = $f((a, s, dist, dur = 0.45) => { let fn; fn = a.layer($f((actor, t) => { let d, u, yaw; if (($cmp(t, s) <= 0)) { return $D([]);
}
u = $b.min(1.0, ($sub(t, s) / dur));
d = $mul(dist, (1 - Math.pow((1 - u), 3)));
yaw = math.radians(actor.value("root.yaw", t));
return $D([["root.x", $mul((-math.sin(yaw)), d)], ["root.y", $mul(math.cos(yaw), d)]]);
 }, ["actor", "t"]));
 }, ["a", "s", "dist", "dur"]);
backwards = $f((a, s, e, dist) => { let fn, x0, y0, yaw, $1, $2; yaw = math.radians(a.value("root.yaw", s));
$1 = a.value("root.x", s); $2 = a.value("root.y", s); x0 = $1; y0 = $2;
a.hold(s, ["root.x", "root.y"]);
$g(a.ch, "root.x").key(e, $add(x0, $mul(math.sin(yaw), dist)), "linear");
$g(a.ch, "root.y").key(e, $sub(y0, $mul(math.cos(yaw), dist)), "linear");
fn = a.layer($f((actor, t) => { let k; if ((($cmp(t, s) < 0) || ($cmp(t, e) > 0))) { return $D([]);
}
k = math.sin(($mul($mul(2, math.pi), $sub(t, s)) / $mul(10, F)));
return $D([["lleg.swing", $mul(26, k)], ["rleg.swing", $mul((-26), k)], ["larm.swing", $mul((-22), k)], ["rarm.swing", $mul(22, k)], ["root.z", (0.05 * $b.abs(k))], ["torso.pitch", (-6)]]);
 }, ["actor", "t"]));
 }, ["a", "s", "e", "dist"]);
reach_down = $f((a, t) => { let $1; W.release(a, $sub(t, F));
($1 = A, $ck($1.pose, $1, [a, t, $D([["torso.pitch", 42], ["head.nod", 18], ["rarm.swing", 75], ["larm.swing", 20], ["rarm.raise", 6]])], [["dur", $mul(2, F)]]));
 }, ["a", "t"]);
straighten = $f((a, t, face = null) => { let $1; ($1 = A, $ck($1.pose, $1, [a, t, $D([["torso.pitch", 0], ["head.nod", 0], ["rarm.swing", 0], ["larm.swing", 0], ["rarm.raise", 0]])], [["dur", $mul(2, F)], ["face", face]]));
 }, ["a", "t", "face"]);
bus_pass = $f((S, t_mid, y = (-9.5), speed = 42.0, direction = 1) => { let span, ta, tb, yaw, $1, $2, $3; span = 140.0;
$1 = (t_mid - ((span / 2) / speed)); $2 = (t_mid + ((span / 2) / speed)); ta = $1; tb = $2;
yaw = ((direction > 0) ? 0.0 : 180.0);
$m.append(S.props, $D([["kind", "bus"], ["pos", [($mul((-direction), span) / 2), y, 0.06]], ["yaw", yaw], ["path", [[ta, ($mul((-direction), span) / 2), y, yaw], [tb, ($mul(direction, span) / 2), y, yaw]]]]));
($3 = S, $ck($3.effect, $3, [(t_mid - 3.0), "sfx"], [["name", "bus_pass"], ["gain", 0.45]]));
 }, ["S", "t_mid", "y", "speed", "direction"]);
_turkey_keys = $f((start, legs, pecks, dur, speed = 5.5, z0 = 0.0, peck_deg = 28.0, peck_dur = 0.35) => { let a, b_, ct, cx, cy, d, i, keys, moving, n, pitch, pk, plan, px, py, rock, t, t0, ts, u, x, x0, x1, y, y0, y1, yaw, yw, z, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25; $1 = $un(start, 4); t0 = $1[0]; x = $1[1]; y = $1[2]; yaw = $1[3];
plan = [];
$2 = x; $3 = y; $4 = t0; cx = $2; cy = $3; ct = $4;
for ($5 of $it(legs)) { $6 = $un($5, 3); t = $6[0]; x1 = $6[1]; y1 = $6[2]; ts = $b.max(t, ct);
d = math.hypot($sub(x1, cx), $sub(y1, cy));
$m.append(plan, [ts, (ts + (d / speed)), cx, cy, x1, y1]);
$7 = x1; $8 = y1; $9 = (ts + (d / speed)); cx = $7; cy = $8; ct = $9;
}
keys = [];
n = ($b.int($mul(dur, 12)) + 1);
yw = yaw;
for ($10 of $it($b.range(n))) { i = $10; t = (i / 12.0);
$11 = x; $12 = y; $13 = 0.0; $14 = 0.0; $15 = false; px = $11; py = $12; z = $13; rock = $14; moving = $15;
for ($16 of $it(plan)) { $17 = $un($16, 6); a = $17[0]; b_ = $17[1]; x0 = $17[2]; y0 = $17[3]; x1 = $17[4]; y1 = $17[5]; if (($cmp(t, b_) >= 0)) { $18 = x1; $19 = y1; px = $18; py = $19;
} else { if (($cmp(t, a) >= 0)) { u = ($sub(t, a) / $b.max(1e-06, $sub(b_, a)));
$20 = $add(x0, $mul($sub(x1, x0), u)); $21 = $add(y0, $mul($sub(y1, y0), u)); px = $20; py = $21;
yw = math.degrees(math.atan2((-$sub(x1, x0)), $sub(y1, y0)));
z = (0.18 * $b.abs(math.sin($mul($sub(t, a), 14))));
rock = (8 * math.sin($mul($sub(t, a), 14)));
moving = true;
break;
}
}
}
pitch = 0.0;
for ($22 of $it(pecks)) { pk = $22; if (((0 <= ($23 = $sub(t, pk))) && ($cmp($23, peck_dur) < 0))) { pitch = ((-peck_deg) * math.sin(($mul(math.pi, $sub(t, pk)) / peck_dur)));
}
}
if ((!$T(moving) && (pitch === 0.0))) { z = (0.03 * math.sin($mul(t, 5)));
}
$m.append(keys, [t, px, py, $add(yw, rock), $add(z, z0), pitch]);
$24 = px; $25 = py; x = $24; y = $25;
}
return keys;
 }, ["start", "legs", "pecks", "dur", "speed", "z0", "peck_deg", "peck_dur"]);
add_turkeys = $f((S, b, at, actors) => { let _lerp, a, base, hov, keys, legs, out, show, sk, src, tk, vis, x, y, yaw, zk, $1, $2, $3, $4, $5, $6; out = $D([]);
for ($1 of $it($m.get(b, "turkeys", []))) { tk = $1; show = ($in("show", tk) ? at($g(tk, "show")) : 0.0);
if (($T($b.isinstance($m.get(tk, "at"), $b.str)) && $in($g(tk, "at"), actors))) { a = $g(actors, $g(tk, "at"));
$2 = a.value("root.x", show); $3 = a.value("root.y", show); $4 = a.value("root.yaw", show); x = $2; y = $3; yaw = $4;
} else { $6 = $un($sl(($T($5 = $m.get(tk, "at")) ? $5 : [0, 0, 0]), null, 3, null), 3); x = $6[0]; y = $6[1]; yaw = $6[2];
}
vis = [[0.0, (show <= 0.0)]];
if ((show > 0)) { $m.append(vis, [show, true]);
}
if ($in("hide", tk)) { $m.append(vis, [at($g(tk, "hide")), false]);
}
legs = (($x) => { const $r = []; let w, $1; for ($1 of $it($x)) { w = $1; $r.push([at($g(w, 0)), $g(w, 1), $g(w, 2)]); } return $r; })($m.get(tk, "walk", []));
keys = $ck(_turkey_keys, null, [[0.0, x, y, yaw], legs, (($x) => { const $r = []; let p, $1; for ($1 of $it($x)) { p = $1; $r.push(at(p)); } return $r; })($m.get(tk, "pecks", [])), S.duration], [["speed", $m.get(tk, "speed", 5.5)], ["z0", $m.get(tk, "z", 0.0)], ["peck_deg", $m.get(tk, "peck_deg", 28.0)], ["peck_dur", $m.get(tk, "peck_dur", 0.35)]]);
if ($in($m.get(tk, "trail"), actors)) { src = $g(actors, $g(tk, "trail"));
keys = (($x) => { const $r = []; let _x, _y, _yw, pt, t, z, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 6); t = $2[0]; _x = $2[1]; _y = $2[2]; _yw = $2[3]; z = $2[4]; pt = $2[5]; $r.push([t, src.value("root.x", t), src.value("root.y", t), src.value("root.yaw", t), z, pt]); } return $r; })(keys);
}
zk = (($x) => { const $r = []; let v, w, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); w = $2[0]; v = $2[1]; $r.push([at(w), v]); } return $r; })($m.get(tk, "z_keys", []));
sk = (($x) => { const $r = []; let v, w, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); w = $2[0]; v = $2[1]; $r.push([at(w), v]); } return $r; })($m.get(tk, "scale_keys", []));
hov = $m.get(tk, "hover", 0.0);
if (($T(zk) || $T(sk) || $T(hov))) { _lerp = $f((ks, t, dflt) => { let ta, tb, u, va, vb, $1, $2, $3, $4; if (!$T(ks)) { return dflt;
}
if (($cmp(t, $g($g(ks, 0), 0)) <= 0)) { return $g($g(ks, 0), 1);
}
for ($1 of $it($b.zip(ks, $sl(ks, 1, null, null)))) { $2 = $un($1, 2); $3 = $un($2[0], 2); ta = $3[0]; va = $3[1]; $4 = $un($2[1], 2); tb = $4[0]; vb = $4[1]; if ((($cmp(ta, t) <= 0) && ($cmp(t, tb) <= 0))) { u = ($sub(t, ta) / $b.max(1e-06, $sub(tb, ta)));
u = $mul($mul(u, u), (3 - $mul(2, u)));
return $add(va, $mul($sub(vb, va), u));
}
}
return $g($g(ks, (-1)), 1);
 }, ["ks", "t", "dflt"]);
base = $m.get(tk, "scale", 1.0);
keys = (($x) => { const $r = []; let pt, t, x_, y_, yw, z, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 6); t = $2[0]; x_ = $2[1]; y_ = $2[2]; yw = $2[3]; z = $2[4]; pt = $2[5]; $r.push([t, x_, y_, yw, $add(($T(zk) ? _lerp(zk, t, z) : z), $mul(hov, math.sin($mul($mul($mul(t, 2), math.pi), 1.4)))), pt, $mul(base, _lerp(sk, t, 1.0))]); } return $r; })(keys);
}
$m.append(S.props, $D([["kind", "turkey"], ["pos", [x, y, 0.0]], ["yaw", yaw], ["scale", $m.get(tk, "scale", 1.0)], ["path", keys], ["vis", vis], ["style", $m.get(tk, "style", "turkey")]]));
$s(out, $g(tk, "id"), [x, y]);
}
return out;
 }, ["S", "b", "at", "actors"]);
add_followers = $f((S, b, at, actors, cast, seed) => { let L, a, ax, ay, back, c, cols, dur, ex, ey, fd, fx, fy, gap, hd, i, k, leave, moving, n, off_b, off_r, pool, r, random, rng, row, rx, ry, sx, sy, ta, tl, x0, x1, y0, y1, yaw, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25, $26, $27; random = $imp("random");
for ($1 of $it($b.enumerate($m.get(b, "followers", [])))) { $2 = $un($1, 2); k = $2[0]; fd = $2[1]; L = $g(actors, $g(fd, "leader"));
dur = S.duration;
$3 = L.value("root.x", 0.0); $4 = L.value("root.y", 0.0); x0 = $3; y0 = $4;
$5 = L.value("root.x", dur); $6 = L.value("root.y", dur); x1 = $5; y1 = $6;
moving = (math.hypot($sub(x1, x0), $sub(y1, y0)) > 1.0);
hd = (!$T(moving) ? math.radians(L.value("root.yaw", 0.0)) : math.atan2((-$sub(x1, x0)), $sub(y1, y0)));
$7 = (-math.sin(hd)); $8 = math.cos(hd); fx = $7; fy = $8;
$9 = fy; $10 = (-fx); rx = $9; ry = $10;
$11 = $m.get(fd, "n", 20); $12 = $m.get(fd, "cols", 5); n = $11; cols = $12;
$13 = $m.get(fd, "gap", 2.0); $14 = $m.get(fd, "row", 2.3); $15 = $m.get(fd, "back", 3.2); gap = $13; row = $14; back = $15;
rng = random.Random($add($mul(seed, 31), k));
pool = ($T($16 = $m.get(fd, "avatars")) ? $16 : (($x) => { const $r = []; let a, $1; for ($1 of $it($x)) { a = $1; if (!!$in(a, $b.set($m.values(cast)))) continue; $r.push(a); } return $r; })(crowd.EXTRAS));
leave = ($in("leave", fd) ? at($g(fd, "leave")) : null);
for ($17 of $it($b.range(n))) { i = $17; $18 = Math.floor(i / cols); $19 = $mod(i, cols); r = $18; c = $19;
off_r = $add($mul((c - ((cols - 1) / 2)), gap), rng.uniform((-0.35), 0.35));
off_b = $add($add(back, $mul(r, row)), rng.uniform((-0.3), 0.3));
sx = $add($sub(x0, $mul(fx, off_b)), $mul(rx, off_r));
sy = $add($sub(y0, $mul(fy, off_b)), $mul(ry, off_r));
yaw = math.degrees(math.atan2((-fx), fy));
a = ($20 = S, $ck($20.actor, $20, [crowd._name(S)], [["avatar", rng.choice(pool)], ["x", sx], ["y", sy], ["yaw", yaw]]));
a.extra = true;
a.face(0.0, rng.choice(["happy", "neutral", "joy", "smug"]));
if ($in("appear", fd)) { ta = $add(at($g(fd, "appear")), $mul(i, $m.get(fd, "appear_step", 0.03)));
a.visible = [[0.0, false], [ta, true]];
if (($mod(i, 6) === 0)) { ($21 = S, $ck($21.effect, $21, [ta, "sparkle"], [["pos", [sx, sy, 5.0]], ["n", 1]]));
}
}
if ($T($m.get(fd, "loop"))) { ($22 = A, $ck($22.loop, $22, [a, $add(at($m.get(fd, "loop_at", 0.0)), rng.uniform(0, 0.2)), ($T(leave) ? leave : dur)], [["kind", $g(fd, "loop")]]));
}
if ($T(moving)) { ex = $add($sub(x1, $mul(fx, off_b)), $mul(rx, off_r));
ey = $add($sub(y1, $mul(fy, off_b)), $mul(ry, off_r));
($23 = W, $ck($23.walk, $23, [a, $add((0.12 + $mul(0.05, r)), rng.uniform(0, 0.12)), ex, ey], [["scene", S], ["gait", $m.get(fd, "gait", "walk")], ["stop_at_end", !$T($m.get(fd, "through", false))]]));
} else { if (!$T($m.get(fd, "loop"))) { ($24 = SI, $ck($24.hold, $24, [a, 0.0, ($T(leave) ? leave : dur)], [["kind", "alive"]]));
}
}
if ((leave != null)) { tl = $add($add(leave, $mul($sub((n - 1), i), $m.get(fd, "leave_step", 0.06))), rng.uniform(0, 0.1));
$25 = a.value("root.x", tl); $26 = a.value("root.y", tl); ax = $25; ay = $26;
($27 = W, $ck($27.walk, $27, [a, tl, $add($sub(ax, $mul(fx, 40)), $mul(rx, rng.uniform((-6), 6))), $add($sub(ay, $mul(fy, 40)), $mul(ry, rng.uniform((-6), 6)))], [["scene", S], ["stop_at_end", false]]));
}
}
}
 }, ["S", "b", "at", "actors", "cast", "seed"]);
_sink_layer = $f((a) => { let fn; if ($T($b.getattr(a, "_sink_on", false))) { return null;
}
a._sink_on = true;
fn = a.layer($f((actor, t) => { let d, depth, dur, e, t0, u, $1, $2; d = actor.sink_start;
for ($1 of $it($b.sorted(actor.sink_keys))) { $2 = $un($1, 3); t0 = $2[0]; depth = $2[1]; dur = $2[2]; if (($cmp(t, $add(t0, dur)) >= 0)) { d = depth;
} else { if (($cmp(t, t0) > 0)) { u = ($sub(t, t0) / dur);
e = ((1 - Math.pow((1 - u), 3)) + $mul((0.12 * math.sin($mul(math.pi, u))), (($cmp(depth, d) > 0) ? 1 : (-1))));
d = $add(d, $mul($sub(depth, d), $b.min(1.1, e)));
break;
} else { break;
}
}
}
return ($T(d) ? $D([["root.z", (-d)]]) : $D([]));
 }, ["actor", "t"]));
 }, ["a"]);
CHEAT = 1.8;
_contact = $f((S, a, b, t0, t1) => { if (!$T($b.hasattr(S, "contacts"))) { S.contacts = [];
}
$m.append(S.contacts, [[a.name, b.name], t0, t1]);
 }, ["S", "a", "b", "t0", "t1"]);
bug_to = $f((a, t, stage, dur = 0.6) => { if (!$T($b.hasattr(a, "bug_keys"))) { a.bug_keys = [[0.0, $b.getattr(a, "bug_start", 0.0), 0.0]];
}
$m.append(a.bug_keys, [t, $b.max(0.0, $b.min(3.0, stage)), dur]);
 }, ["a", "t", "stage", "dur"]);
_fly_layer = $f((a) => { let fn; if ($T($b.getattr(a, "_fly_on", false))) { return null;
}
a._fly_on = true;
fn = a.layer($f((actor, t) => { let dur, h, hh, t0, u, $1, $2; h = 0.0;
for ($1 of $it($b.sorted(actor.fly_keys))) { $2 = $un($1, 3); t0 = $2[0]; hh = $2[1]; dur = $2[2]; if (($cmp(t, $add(t0, dur)) >= 0)) { h = hh;
} else { if (($cmp(t, t0) > 0)) { u = ($sub(t, t0) / dur);
h = $add(h, $mul($sub(hh, h), (1 - Math.pow((1 - u), 3))));
break;
} else { break;
}
}
}
if ((h <= 0.01)) { return $D([]);
}
return $D([["root.z", $add(h, $mul((0.25 * math.sin($mul($mul($mul(t, 2), math.pi), 1.6))), $b.min(1.0, (h / 1.5))))]]);
 }, ["actor", "t"]));
 }, ["a"]);
fly_to = $f((a, t, h, dur = 0.5) => { if (!$T($b.hasattr(a, "fly_keys"))) { a.fly_keys = [[0.0, $b.getattr(a, "fly_start", 0.0), 0.0]];
}
$m.append(a.fly_keys, [t, h, dur]);
_fly_layer(a);
 }, ["a", "t", "h", "dur"]);
GIRTH_AT = 2.6;
BELLY = true;
girth_to = $f((a, t, g, dur = 0.35) => { if (!$T($b.hasattr(a, "girth_keys"))) { a.girth_keys = [[0.0, $b.min(1.0, ($b.getattr(a, "sink_start", 0.0) / GIRTH_AT)), 0.0]];
}
$m.append(a.girth_keys, [t, $b.max(0.0, $b.min(1.0, g)), dur]);
 }, ["a", "t", "g", "dur"]);
sink_to = $f((a, t, depth, dur = 0.35) => { let $1; if (!$T($b.hasattr(a, "sink_keys"))) { $1 = $un([[], $b.getattr(a, "sink_start", 0.0)], 2); a.sink_keys = $1[0]; a.sink_start = $1[1];
}
$m.append(a.sink_keys, [t, depth, dur]);
_sink_layer(a);
if ($T(BELLY)) { girth_to(a, t, (depth / GIRTH_AT), dur);
}
 }, ["a", "t", "depth", "dur"]);
hold_item = $f((a, item, t0, t1) => { if (!$T($b.hasattr(a, "held"))) { a.held = [];
}
$m.append(a.held, [item, $b.round(t0, 3), $b.round(t1, 3)]);
 }, ["a", "item", "t0", "t1"]);
_depth_at = $f((a, t) => { let d, depth, dur, t0, $1, $2; d = $b.getattr(a, "sink_start", 0.0);
for ($1 of $it($b.sorted($b.getattr(a, "sink_keys", [])))) { $2 = $un($1, 3); t0 = $2[0]; depth = $2[1]; dur = $2[2]; if (($cmp(t0, t) <= 0)) { d = depth;
}
}
return d;
 }, ["a", "t"]);
build_beat = $f((plan, i) => { let S, T0, UPPER, _res, a, actors, arm, at, avoid, b, base_az, busy, c, c0, c1, cast, cx, cy, d, daz, done, du, dur, evs, f0, f1, falls, fr, fx, fy, g, gait, group, h, hug, info, item, k, k_, keys, ko, life, lp, lx, ly, lyaw, lz, mx, my, n, na, name, nb, nm, nxt, o, on, others, ox, oy, p_, pl, pos, pr, px, py, pz, q_, qx, qy, reactions, ride, said, sg, sh, show, st, st_, subj, subj_list, t, t_, t_end, tg, tk, tr, tt, u, verb, vis, walkers, who, x, x0, x1, xs, y, y0, y1, yaw, ys, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25, $26, $27, $28, $29, $30, $31, $32, $33, $34, $35, $36, $37, $38, $39, $40, $41, $42, $43, $44, $45, $46, $47, $48, $49, $50, $51, $52, $53, $54, $55, $56, $57, $58, $59, $60, $61, $62, $63, $64, $65, $66, $67, $68, $69, $70, $71, $72, $73, $74, $75, $76, $77, $78, $79, $80, $81, $82, $83, $84, $85, $86, $87, $88, $89, $90, $91, $92, $93, $94, $95, $96, $97, $98, $99, $100, $101, $102, $103, $104, $105, $106, $107, $108, $109, $110, $111, $112, $113, $114, $115, $116, $117, $118, $119, $120, $121, $122, $123, $124, $125, $126, $127, $128, $129, $130, $131, $132, $133, $134, $135, $136, $137, $138, $139, $140, $141, $142, $143, $144, $145, $146, $147, $148, $149, $150, $151, $152, $153, $154, $155, $156, $157, $158, $159, $160, $161, $162; BELLY = $m.get(plan.p, "belly", true);
b = $g($g(plan.p, "beats"), i);
$1 = $un(frames_of($g(b, "_t0"), $g(b, "_t1")), 2); f0 = $1[0]; f1 = $1[1];
T0 = (f0 / FPS);
S = ($2 = anim, $ck($2.Scene, $2, [$fmt("beat_%02d", i, false)], [["duration", ($sub(f1, f0) / FPS)], ["set_name", $m.get(b, "set", "baseplate")]]));
if ($T($m.get(b, "look"))) { S.look = $g(b, "look");
}
cast = $g(plan.p, "cast");
who = $or($b.set($m.get(b, "place", $D([]))), (($x) => { const $r = $b.set(); let d, $1; for ($1 of $it($x)) { d = $1; if (!$in("who", d)) continue; $r.add($g(d, "who")); } return $r; })($m.get(b, "do", [])));
actors = $D([]);
for ($3 of $it($b.enumerate($b.sorted(who)))) { $4 = $un($3, 2); k = $4[0]; name = $4[1]; $6 = $un($sl(($T($5 = $m.get($m.get(b, "place", $D([])), name)) ? $5 : [((((-3.5) * ($b.len(who) - 1)) / 2) + $mul(3.5, k)), 0.0, 0.0]), null, 3, null), 3); x = $6[0]; y = $6[1]; yaw = $6[2];
$s(actors, name, ($7 = S, $ck($7.actor, $7, [name], [["avatar", $m.get(cast, name, name)], ["x", x], ["y", y], ["yaw", yaw]])));
pl = ($T($8 = $m.get($m.get(b, "place", $D([])), name)) ? $8 : []);
if ((($b.len(pl) > 3) && $T($g(pl, 3)))) { $g(actors, name).sink_start = $g(pl, 3);
$g(actors, name).sink_keys = [];
_sink_layer($g(actors, name));
if ($T(BELLY)) { girth_to($g(actors, name), 0.0, ($g(pl, 3) / GIRTH_AT), 0.0);
}
}
}
for ($9 of $it($m.items(($T($10 = $m.get(b, "bugs")) ? $10 : $D([]))))) { $11 = $un($9, 2); name = $11[0]; st = $11[1]; if ($in(name, actors)) { $g(actors, name).bug_start = $b.float(st);
bug_to($g(actors, name), 0.0, $b.float(st), 0.0);
}
}
for ($12 of $it($m.items(($T($13 = $m.get(b, "flying")) ? $13 : $D([]))))) { $14 = $un($12, 2); name = $14[0]; h = $14[1]; if ($in(name, actors)) { $g(actors, name).fly_start = $b.float(h);
fly_to($g(actors, name), 0.0, $b.float(h), 0.0);
}
}
at = $f((v) => { return _at(b, v, T0);
 }, ["v"]);
dur = S.duration;
$15 = $b.set(); $16 = []; $17 = []; $18 = []; busy = $15; falls = $16; walkers = $17; reactions = $18;
for ($19 of $it($m.get(b, "do", []))) { d = $19; verb = $g(d, "do");
t = at($m.get(d, "at", 0.0));
if ((verb === "sfx")) { ($20 = S, $ck($20.effect, $20, [t, "sfx"], [["name", $g(d, "name")], ["gain", $m.get(d, "gain", 0.8)], ["dur", $m.get(d, "dur")]]));
continue;
}
a = $g(actors, $g(d, "who"));
$m.add(busy, $g(d, "who"));
if ($in(verb, ["walk", "run", "scurry", "carry"])) { gait = ((verb === "walk") ? "walk" : verb);
($21 = W, $ck($21.walk, $21, [a, t, $g($g(d, "to"), 0), $g($g(d, "to"), 1)], [["scene", S], ["gait", gait], ["stop_at_end", $m.get(d, "stop", (verb !== "run"))]]));
$m.append(walkers, [t, a]);
if ($T($m.get(d, "plow"))) { $22 = a.value("root.x", t); $23 = a.value("root.y", t); px = $22; py = $23;
tt = (t + 0.15);
while (($cmp(tt, (dur - 0.1)) < 0)) { $24 = a.value("root.x", tt); $25 = a.value("root.y", tt); qx = $24; qy = $25;
if ((math.hypot($sub(qx, px), $sub(qy, py)) > 0.9)) { ($26 = S, $ck($26.effect, $26, [tt, "dust"], [["pos", [qx, qy, 0.0]], ["n", 6], ["spread", 1.6], ["size", 0.5]]));
$27 = qx; $28 = qy; px = $27; py = $28;
}
tt = (tt + 0.3);
}
($29 = S, $ck($29.effect, $29, [(t + 0.1), "sfx"], [["name", "whoosh"], ["gain", 0.35]]));
}
} else { if ((verb === "fall")) { $ck(fall_now, null, [S, a, t], [["face", $m.get(d, "face", "love")], ["direction", $m.get(d, "direction", 1)]]);
($30 = S, $ck($30.effect, $30, [t, "sfx"], [["name", "thud"], ["gain", $m.get(d, "gain", 0.8)]]));
$m.append(falls, [t, a]);
} else { if ((verb === "drop")) { h = $m.get(d, "height", 8.0);
drop_from(a, $b.max(0.0, $sub(t, $m.get(d, "time", 0.7))), t, h);
$ck(fall_now, null, [S, a, t], [["face", $m.get(d, "face", "love")]]);
($31 = S, $ck($31.effect, $31, [t, "sfx"], [["name", "thud"], ["gain", 1.0]]));
($32 = S, $ck($32.effect, $32, [t, "impact"], [["pos", [a.value("root.x", t), a.value("root.y", t), 0.3]]]));
$m.append(falls, [t, a]);
} else { if ((verb === "fall_back")) { ($33 = FL, $ck($33.fall_back, $33, [a, t], [["scene", S]]));
($34 = S, $ck($34.effect, $34, [(t + 0.2), "sfx"], [["name", "thud"], ["gain", 0.8]]));
$m.append(falls, [(t + 0.2), a]);
} else { if ((verb === "slide")) { slide(a, t, $m.get(d, "dist", 6.0), $m.get(d, "dur", 0.55));
($35 = S, $ck($35.effect, $35, [(t + 0.1), "sfx"], [["name", "whoosh"], ["gain", 0.5]]));
} else { if ((verb === "backwards")) { backwards(a, t, $add(t, $m.get(d, "dur", 1.4)), $m.get(d, "dist", 5.0));
} else { if ((verb === "get_up")) { ($36 = FL, $ck($36.get_up, $36, [a, t], [["scene", S]]));
} else { if ((verb === "help_up")) { tg = $g(actors, $g(d, "target"));
reach_down(a, t);
($37 = FL, $ck($37.get_up, $37, [tg, (t + 0.6)], [["scene", S]]));
straighten(a, (t + 0.8));
($38 = S, $ck($38.effect, $38, [(t + 0.7), "sfx"], [["name", "boing"], ["gain", 0.4]]));
} else { if ((verb === "jump")) { ($39 = J, $ck($39.jump, $39, [a, t], [["dx", $m.get(d, "dx", 0.0)], ["dy", $m.get(d, "dy", 0.0)], ["height", $m.get(d, "height")], ["scene", S]]));
} else { if ((verb === "hop")) { ($40 = J, $ck($40.hop, $40, [a, t], [["scene", S]]));
} else { if ((verb === "pose")) { ($41 = A, $ck($41.pose, $41, [a, t, $g(d, "pose")], [["face", $m.get(d, "face")]]));
$m.append(reactions, [t, a]);
} else { if ((verb === "look")) { ($42 = A, $ck($42.look, $42, [a, t], [["turn", $m.get(d, "turn", 0.0)], ["nod", $m.get(d, "nod", 0.0)]]));
} else { if ((verb === "nod")) { A.nod(a, t);
} else { if ((verb === "shock")) { A.shock(a, t);
$m.append(reactions, [t, a]);
} else { if ((verb === "wave")) { ($43 = A, $ck($43.wave, $43, [a, t], [["side", $m.get(d, "side", "r")], ["face", $m.get(d, "face", "happy")]]));
} else { if ((verb === "point")) { ($44 = A, $ck($44.point, $44, [a, t], [["at_xy", $b.tuple($m.get(d, "xy", [0.0, 8.0]))], ["face", $m.get(d, "face")]]));
} else { if ((verb === "face")) { a.face(t, $g(d, "face"));
} else { if ((verb === "turn")) { ($45 = W, $ck($45.turn, $45, [a, t, $m.get(d, "yaw", 0.0)], [["scene", S]]));
} else { if ((verb === "alive")) { ($46 = SI, $ck($46.hold, $46, [a, t, ($in("until", d) ? at($g(d, "until")) : dur)], [["kind", "alive"]]));
} else { if ((verb === "turkey")) { a.show(t, false);
($47 = S, $ck($47.effect, $47, [t, "sparkle"], [["pos", [a.value("root.x", t), a.value("root.y", t), 2.5]], ["n", 4], ["area", 1.2]]));
($48 = S, $ck($48.effect, $48, [t, "dust"], [["pos", [a.value("root.x", t), a.value("root.y", t), 0.0]], ["n", 9], ["spread", 2.2]]));
($49 = S, $ck($49.effect, $49, [t, "sfx"], [["name", "ui_pop"], ["gain", 0.6]]));
($50 = S, $ck($50.effect, $50, [t, "sfx"], [["name", "sparkle"], ["gain", 0.4]]));
$m.append(reactions, [t, a]);
} else { if ((verb === "unturkey")) { a.visible = [[0.0, false], [t, true]];
($51 = S, $ck($51.effect, $51, [t, "sparkle"], [["pos", [a.value("root.x", t), a.value("root.y", t), 2.5]], ["n", 5], ["area", 1.5]]));
($52 = S, $ck($52.effect, $52, [t, "sfx"], [["name", "sparkle"], ["gain", 0.6]]));
$m.append(reactions, [t, a]);
} else { if ((verb === "sink")) { sink_to(a, t, $m.get(d, "to", $add(_depth_at(a, t), $m.get(d, "by", 0.3))), $m.get(d, "dur", 0.35));
if ($T($m.get(d, "slam"))) { $53 = a.value("root.x", t); $54 = a.value("root.y", t); px = $53; py = $54;
($55 = S, $ck($55.effect, $55, [(t + 0.05), "sfx"], [["name", "thud"], ["gain", 0.9]]));
($56 = S, $ck($56.effect, $56, [(t + 0.05), "dust"], [["pos", [px, py, 0.0]], ["n", 9], ["spread", 2.0]]));
($57 = S, $ck($57.effect, $57, [(t + 0.05), "impact"], [["pos", [px, py, 0.05]], ["style", "ground"], ["radius", 2.0]]));
$m.append(reactions, [t, a]);
} else { ($58 = S, $ck($58.effect, $58, [t, "sfx"], [["name", "hit_soft_light"], ["gain", 0.4]]));
}
} else { if ((verb === "pop")) { sink_to(a, t, 0.0, $m.get(d, "dur", 0.22));
($59 = J, $ck($59.hop, $59, [a, $add(t, $m.get(d, "dur", 0.22))], [["scene", S]]));
$60 = a.value("root.x", t); $61 = a.value("root.y", t); px = $60; py = $61;
($62 = S, $ck($62.effect, $62, [t, "dust"], [["pos", [px, py, 0.0]], ["n", 8], ["spread", 1.8]]));
($63 = S, $ck($63.effect, $63, [t, "sfx"], [["name", "boing"], ["gain", 0.6]]));
($64 = S, $ck($64.effect, $64, [(t + 0.1), "sparkle"], [["pos", [px, py, 4.5]], ["n", 2], ["area", 1.0]]));
$m.append(reactions, [t, a]);
} else { if ((verb === "hold")) { t_end = ($in("until", d) ? at($g(d, "until")) : dur);
item = $m.get(d, "item", "phone");
hold_item(a, item, t, t_end);
if ((!$in(item, ["phone", "camera"]) && ($m.get(d, "arm") !== "down"))) { ($65 = A, $ck($65.pose, $65, [a, t, $D([["rarm.swing", 88], ["rarm.raise", (-4)]])], [["face", $m.get(d, "face")]]));
if (($cmp(t_end, (dur - 0.2)) < 0)) { A.pose(a, t_end, $D([["rarm.swing", 0], ["rarm.raise", 0]]));
}
}
} else { if ((verb === "selfie")) { ($66 = A, $ck($66.pose, $66, [a, (t - 0.25), $D([["rarm.swing", 150], ["rarm.raise", (-12)], ["head.nod", (-12)], ["larm.swing", 0]])], [["face", $m.get(d, "face", "smug")]]));
hold_item(a, "phone", $b.max(0.0, (t - 0.45)), (t + 0.9));
($67 = S, $ck($67.effect, $67, [t, "flash"], [["color", "#ffffff"], ["half", 1.5], ["peak", $m.get(d, "flash", 0.45)], ["frames", 5]]));
($68 = S, $ck($68.effect, $68, [t, "sfx"], [["name", "ui_toggle"], ["gain", 0.6]]));
if ($T($m.get(d, "sink", 0.3))) { sink_to(a, (t + 0.05), $add(_depth_at(a, t), $m.get(d, "sink", 0.3)), 0.3);
($69 = S, $ck($69.effect, $69, [(t + 0.1), "sfx"], [["name", "hit_soft_light"], ["gain", 0.3]]));
}
$m.append(reactions, [t, a]);
} else { if ((verb === "photo")) { ($70 = A, $ck($70.pose, $70, [a, (t - 0.3), $D([["rarm.swing", 95], ["larm.swing", 95], ["rarm.raise", 18], ["larm.raise", 18], ["head.nod", 5]])], [["face", $m.get(d, "face", "happy")]]));
hold_item(a, $m.get(d, "item", "camera"), $b.max(0.0, (t - 0.5)), (t + 1.0));
($71 = S, $ck($71.effect, $71, [t, "flash"], [["color", "#ffffff"], ["half", 2.0], ["peak", $m.get(d, "flash", 0.6)], ["frames", 6]]));
($72 = S, $ck($72.effect, $72, [t, "sfx"], [["name", "ui_toggle"], ["gain", 0.7]]));
if ($in($m.get(d, "target"), actors)) { tg = $g(actors, $g(d, "target"));
sink_to(tg, (t + 0.08), $b.max(0.0, $sub(_depth_at(tg, t), $m.get(d, "lift", 0.4))), 0.35);
($73 = S, $ck($73.effect, $73, [(t + 0.1), "sparkle"], [["pos", [tg.value("root.x", t), tg.value("root.y", t), 4.5]], ["n", 1]]));
($74 = S, $ck($74.effect, $74, [(t + 0.1), "sfx"], [["name", "rise"], ["gain", 0.4]]));
}
$m.append(reactions, [t, a]);
} else { if ((verb === "loop")) { ($75 = A, $ck($75.loop, $75, [a, t, ($in("until", d) ? at($g(d, "until")) : dur)], [["kind", $m.get(d, "kind", "scrub")]]));
} else { if ((verb === "sit")) { on = $m.get(d, "on", "floor");
if ((on === "floor")) { st_ = $D([["h", 0.0]]);
} else { st_ = propinfo.seat($m.get(b, "set", "baseplate"), on, $add($b.list(S.props), $m.get(b, "props", [])));
}
$s(st_, "box", false);
done = ($76 = SI, $ck($76.sit, $76, [a, t], [["seat", st_], ["scene", S], ["face", $m.get(d, "face")]]));
if ($T($m.startswith(on, "swing"))) { done = U.hold_ropes(a, done);
}
SI.sit_idle(a, done, ($in("until", d) ? at($g(d, "until")) : dur));
$m.append(reactions, [t, a]);
} else { if ((verb === "stand")) { ($77 = SI, $ck($77.stand_up, $77, [a, t], [["face", $m.get(d, "face")]]));
} else { if ($in(verb, ["lie", "sleep"])) { if (($m.get(d, "on") === "bed")) { $78 = (-8.6); $79 = (-3.6); $80 = 2.6; $81 = 0.0; lx = $78; ly = $79; lz = $80; lyaw = $81;
} else { $82 = $m.get(d, "x", a.value("root.x", t)); $83 = $m.get(d, "y", a.value("root.y", t)); lx = $82; ly = $83;
$84 = $m.get(d, "z", 0.0); $85 = $m.get(d, "yaw", 0.0); lz = $84; lyaw = $85;
}
done = ($86 = U, $ck($86.lie, $86, [a, t, lx, ly, lz, lyaw], [["face", ((verb === "sleep") ? "sleep" : $m.get(d, "face"))]]));
if ((verb === "sleep")) { U.sleep_layer(a, done, dur);
}
} else { if ((verb === "eat")) { if ($T($m.get(d, "item"))) { hold_item(a, $g(d, "item"), t, ($in("until", d) ? at($g(d, "until")) : dur));
}
U.eat(a, t, ($in("until", d) ? at($g(d, "until")) : dur));
$m.append(reactions, [t, a]);
} else { if ((verb === "rock_race")) { $87 = a.value("root.x", t); $88 = a.value("root.y", t); x0 = $87; y0 = $88;
$89 = $un($g(d, "to"), 2); x1 = $89[0]; y1 = $89[1];
yaw = math.degrees(math.atan2((-$sub(x1, x0)), $sub(y1, y0)));
ride = $m.get(d, "dur", 2.0);
done = ($90 = SI, $ck($90.sit, $90, [a, t], [["seat", $D([["x", x0], ["y", y0], ["yaw", yaw], ["h", 1.6], ["box", false]])], ["scene", S], ["face", $m.get(d, "face")]]));
$91 = a.value("root.x", done); $92 = a.value("root.y", done); cx = $91; cy = $92;
($93 = a, $ck($93.move, $93, [done, ride, $D([["root.x", $add(cx, $sub(x1, x0))], ["root.y", $add(cy, $sub(y1, y0))]])], [["ease", "linear"]]));
n = $b.max(2, $b.int((ride / 0.2)));
for ($94 of $it($b.range(n))) { k = $94; ($95 = a, $ck($95.move, $95, [(done + ($mul(k, ride) / n)), (ride / n), $D([["torso.pitch", ($T($mod(k, 2)) ? 10 : (-8))], ["head.nod", ($T($mod(k, 2)) ? 6 : (-4))]])], [["ease", "out"]]));
}
fy = math.radians(yaw);
$96 = (math.sin(fy) * 0.0); $97 = ((-math.cos(fy)) * 0.0); ox = $96; oy = $97;
keys = [[0.0, x0, y0, yaw, 0.0, 0.0], [done, x0, y0, yaw, 0.0, 0.0]];
for ($98 of $it($b.range((n + 1)))) { k = $98; tk = (done + ($mul(k, ride) / n));
u = (k / n);
$m.append(keys, [tk, $add($add(x0, $mul($sub(x1, x0), u)), ox), $add($add(y0, $mul($sub(y1, y0), u)), oy), yaw, 0.0, ($T($mod(k, 2)) ? 9 : (-9))]);
}
$m.append(S.props, $D([["kind", "lib"], ["prop", "rocking_chair"], ["name", "rocking chair"], ["said", true], ["pos", [x0, y0, 0.0]], ["yaw", yaw], ["scale", 1.0], ["size", propinfo.size("rocking_chair")], ["path", keys]]));
$m.append(walkers, [t, a]);
} else { if ((verb === "ride")) { U.ride(S, a, t, ($in("until", d) ? at($g(d, "until")) : dur), $g($g(d, "to"), 0), $g($g(d, "to"), 1));
$m.append(walkers, [t, a]);
} else { if ((verb === "give")) { ($99 = U, $ck($99.give, $99, [a, $g(actors, $g(d, "to")), t, $m.get(d, "item", "cookie")], [["hold_to", ($in("until", d) ? at($g(d, "until")) : dur)]]));
$m.add(busy, $g(d, "to"));
$m.append(reactions, [t, a]);
} else { if ((verb === "bug")) { st_ = $b.float($m.get(d, "to", 1));
bug_to(a, t, st_, $m.get(d, "dur", ((st_ <= 1) ? 0.9 : 0.3)));
$100 = a.value("root.x", t); $101 = a.value("root.y", t); px = $100; py = $101;
if ((st_ <= 1)) { ($102 = S, $ck($102.effect, $102, [t, "sfx"], [["name", $m.get(d, "sfx", "hit_soft_light")], ["gain", 0.5]]));
} else { ($103 = S, $ck($103.effect, $103, [t, "sfx"], [["name", ((st_ < 3) ? "boing" : "whoosh")], ["gain", 0.6]]));
($104 = S, $ck($104.effect, $104, [t, "sparkle"], [["pos", [px, py, ((st_ < 3) ? 5.2 : 3.5)]], ["n", 2], ["area", 0.8]]));
}
$m.append(reactions, [t, a]);
} else { if ((verb === "cure")) { bug_to(a, t, 0.0, 0.15);
if ($T($b.getattr(a, "fly_keys", null))) { fly_to(a, t, 0.0, 0.45);
}
$105 = a.value("root.x", t); $106 = a.value("root.y", t); px = $105; py = $106;
($107 = S, $ck($107.effect, $107, [t, "sparkle"], [["pos", [px, py, 3.0]], ["n", 6], ["area", 1.6]]));
($108 = S, $ck($108.effect, $108, [t, "sfx"], [["name", "sparkle"], ["gain", 0.7]]));
$m.append(reactions, [t, a]);
} else { if ((verb === "hug")) { tg = $g(actors, $g(d, "to"));
$m.add(busy, $g(d, "to"));
t_end = ($in("until", d) ? at($g(d, "until")) : $b.min(dur, (t + 1.6)));
hug = $D([["arms.swing", [88, 88]], ["arms.raise", [(-30), (-30)]], ["arms.twist", [0, 0]], ["head.tilt", 8]]);
_contact(S, a, tg, (t - 0.4), (t_end + 0.4));
for ($109 of $it([[a, tg], [tg, a]])) { $110 = $un($109, 2); p_ = $110[0]; q_ = $110[1]; ($111 = W, $ck($111.face, $111, [p_, (t - 0.2), q_.value("root.x", t), $add(q_.value("root.y", t), CHEAT)], [["scene", S]]));
($112 = A, $ck($112.pose, $112, [p_, t, hug], [["face", $m.get(d, "face", "happy")]]));
if (($cmp(t_end, (dur - 0.2)) < 0)) { A.pose(p_, t_end, "neutral");
}
}
($113 = S, $ck($113.effect, $113, [(t + 0.1), "sfx"], [["name", "hit_soft_light"], ["gain", 0.35]]));
$m.append(reactions, [t, a]);
} else { if ((verb === "high_five")) { tg = $g(actors, $g(d, "to"));
$m.add(busy, $g(d, "to"));
_contact(S, a, tg, (t - 0.4), (t + 0.6));
for ($114 of $it([[a, tg, "rarm"], [tg, a, "larm"]])) { $115 = $un($114, 3); p_ = $115[0]; q_ = $115[1]; arm = $115[2]; ($116 = W, $ck($116.face, $116, [p_, (t - 0.25), q_.value("root.x", t), $add(q_.value("root.y", t), CHEAT)], [["scene", S]]));
($117 = A, $ck($117.pose, $117, [p_, (t - 0.2), $D([[$add(arm, ".swing"), 150], [$add(arm, ".raise"), (-18)]])], [["face", $m.get(d, "face", "happy")]]));
A.pose(p_, (t + 0.45), "neutral");
}
mx = ($add(a.value("root.x", t), tg.value("root.x", t)) / 2);
my = ($add(a.value("root.y", t), tg.value("root.y", t)) / 2);
($118 = S, $ck($118.effect, $118, [t, "sfx"], [["name", "punch_light"], ["gain", 0.8]]));
($119 = S, $ck($119.effect, $119, [t, "sparkle"], [["pos", [mx, my, 6.0]], ["n", 2], ["area", 0.6]]));
$m.append(reactions, [t, a]);
} else { if ((verb === "draw")) { t_end = ($in("until", d) ? at($g(d, "until")) : $b.min(dur, (t + 1.2)));
hold_item(a, $m.get(d, "item", "marker"), t, t_end);
if ($in($m.get(d, "on"), actors)) { tg = $g(actors, $g(d, "on"));
($120 = W, $ck($120.face, $120, [a, (t - 0.2), tg.value("root.x", t), $add(tg.value("root.y", t), CHEAT)], [["scene", S]]));
_contact(S, a, tg, (t - 0.2), (t_end + 0.3));
$m.add(busy, $g(d, "on"));
}
($121 = A, $ck($121.loop, $121, [a, t, t_end], [["kind", "draw"]]));
if (($cmp(t_end, (dur - 0.2)) < 0)) { A.pose(a, t_end, "neutral");
}
($122 = S, $ck($122.effect, $122, [(t + 0.1), "sfx"], [["name", "ui_pop"], ["gain", 0.3]]));
} else { if ((verb === "scoop")) { tg = $g(actors, $g(d, "target"));
$m.add(busy, $g(d, "target"));
A.lift(a, t, "hold_forward");
_contact(S, a, tg, (t - 0.2), dur);
yaw = math.radians(a.value("root.yaw", t));
$123 = (-math.sin(yaw)); $124 = math.cos(yaw); fx = $123; fy = $124;
($125 = U, $ck($125.lie, $125, [tg, (t + 0.1), $add(a.value("root.x", t), $mul(fx, 1.5)), $add(a.value("root.y", t), $mul(fy, 1.5)), 3.0, (a.value("root.yaw", t) + 90.0)], [["face", $m.get(d, "face")]]));
($126 = S, $ck($126.effect, $126, [t, "sfx"], [["name", "whoosh"], ["gain", 0.4]]));
$m.append(reactions, [t, a]);
} else { if ((verb === "fly")) { fly_to(a, t, $m.get(d, "h", 5.0), $m.get(d, "dur", 0.6));
($127 = S, $ck($127.effect, $127, [t, "sfx"], [["name", "whoosh"], ["gain", 0.5]]));
} else { if ((verb === "land")) { fly_to(a, t, 0.0, $m.get(d, "dur", 0.45));
} else { if ((verb === "hide")) { a.show(t, false);
} else { if ((verb === "vanish")) { a.show(t, false);
($128 = S, $ck($128.effect, $128, [t, "sparkle"], [["pos", [a.value("root.x", t), a.value("root.y", t), 2.5]], ["n", 6], ["area", 1.6]]));
($129 = S, $ck($129.effect, $129, [t, "sfx"], [["name", "ui_pop"], ["gain", 0.5]]));
} else { if ((verb === "show")) { a.visible = [[0.0, false], [t, true]];
} else { throw $b.ValueError($fmt("unknown verb %r in beat %d", [verb, i], true));
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
for ($130 of $it($m.get(b, "do", []))) { d = $130; if (($m.get(d, "do") === "turkey")) { for ($131 of $it($m.get(b, "turkeys", []))) { tk = $131; if ($eq($g(tk, "id"), $m.get(d, "id"))) { $m.setdefault(tk, "show", $m.get(d, "at", 0.0));
$m.setdefault(tk, "at", $g(d, "who"));
}
}
}
if (($m.get(d, "do") === "unturkey")) { for ($132 of $it($m.get(b, "turkeys", []))) { tk = $132; if ($eq($g(tk, "id"), $m.get(d, "id"))) { $m.setdefault(tk, "hide", $m.get(d, "at", 0.0));
}
}
}
}
for ($133 of $it($m.items(actors))) { $134 = $un($133, 2); name = $134[0]; a = $134[1]; if (!$in(name, busy)) { ($135 = SI, $ck($135.hold, $135, [a, 0.0, dur], [["kind", "alive"]]));
} else { U.alive_layer(a, 0.0, dur);
}
}
UPPER = ["pose", "point", "wave", "shock", "selfie", "photo", "hold", "eat", "give", "sit", "lie", "sleep", "ride", "loop", "fall", "drop", "fall_back"];
evs = (($x) => { const $r = []; let d, $1; for ($1 of $it($x)) { d = $1; if (!($in($m.get(d, "do"), UPPER) && $in("who", d))) continue; $r.push([at($m.get(d, "at", 0.0)), d]); } return $r; })($m.get(b, "do", []));
for ($136 of $it(evs)) { $137 = $un($136, 2); t_ = $137[0]; d = $137[1]; if ((($g(d, "do") !== "pose") || $T($m.get(d, "keep")))) { continue;
}
nxt = $b.min($add((($x) => { const $r = []; let e, u, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); u = $2[0]; e = $2[1]; if (!($eq($g(e, "who"), $g(d, "who")) && ($cmp(u, (t_ + 0.01)) > 0))) continue; $r.push(u); } return $r; })(evs), [dur]));
tr = $add(t_, $m.get(d, "hold", 1.6));
if ((($cmp(tr, (nxt - 0.3)) < 0) && ($cmp(tr, (dur - 0.4)) < 0))) { A.pose($g(actors, $g(d, "who")), tr, "neutral");
}
}
add_turkeys(S, b, at, actors);
add_followers(S, b, at, actors, cast, i);
for ($138 of $it($m.get(b, "contacts", []))) { $139 = $un($138, 4); na = $139[0]; nb = $139[1]; c0 = $139[2]; c1 = $139[3]; _contact(S, $g(actors, na), $g(actors, nb), at(c0), ((c1 !== "end") ? at(c1) : dur));
}
for ($140 of $it($m.get(b, "frames", []))) { fr = $140; $m.append(S.props, $D([["kind", "frame"], ["name", $g(fr, "name")], ["pos", $b.tuple($g(fr, "pos"))], ["size", $b.tuple($g(fr, "size"))], ["yaw", 0]]));
}
for ($141 of $it($m.get(b, "signs", []))) { sg = $141; show = at($m.get(sg, "show", 0.0));
if ($in($m.get(sg, "over"), actors)) { o = $g(actors, $g(sg, "over"));
pos = [o.value("root.x", show), o.value("root.y", show), $m.get(sg, "z", 6.4)];
} else { pos = $b.tuple($sl($add($b.list($m.get(sg, "pos", [0, 0, 6])), [6.0]), null, 3, null));
}
vis = $add([[0.0, (show <= 0.0)]], ((show > 0) ? [[show, true]] : []));
if ($in("hide", sg)) { $m.append(vis, [at($g(sg, "hide")), false]);
}
$m.append(S.props, $D([["kind", "sign"], ["text", $g(sg, "text")], ["pos", pos], ["vis", vis], ["show", show], ["color", $m.get(sg, "color", "#facc15")], ["size", $m.get(sg, "size", 1.0)], ["name", "sign"]]));
if ($T($m.get(sg, "drop"))) { $s($g(S.props, (-1)), "drop", $b.float($g(sg, "drop")));
($142 = S, $ck($142.effect, $142, [(show + 0.2), "sfx"], [["name", "thud"], ["gain", 0.8]]));
}
($143 = S, $ck($143.effect, $143, [show, "sfx"], [["name", $m.get(sg, "sfx", "ding")], ["gain", 0.5]]));
}
for ($144 of $it($m.get(b, "props", []))) { pr = $144; if ($T($m.get(pr, "prop"))) { if ($T($m.get(pr, "on"))) { $145 = $un(propinfo.place_on($m.get(b, "set", "baseplate"), $g(pr, "on"), $m.get(pr, "x"), $m.get(pr, "y")), 3); px = $145[0]; py = $145[1]; pz = $145[2];
} else { $146 = $un($sl($add($b.list($g(pr, "pos")), [0.0]), null, 3, null), 3); px = $146[0]; py = $146[1]; pz = $146[2];
}
nm = $m.get(pr, "name", $g(pr, "prop"));
said = $b.any((($x) => { const $r = []; let w, $1, $2; for ($1 of $it($x)) { w = $1; $r.push(($T($2 = w) ? re.search($fmt("\\b%s", re.escape(w), false), $m.lower($g(b, "text"))) : $2)); } return $r; })($m.split($m.lower(nm))));
lp = $D([["kind", "lib"], ["prop", $g(pr, "prop")], ["name", nm], ["said", said], ["pos", [px, py, pz]], ["yaw", $m.get(pr, "yaw", 0)], ["scale", $m.get(pr, "scale", 1.0)], ["size", $b.tuple((($x) => { const $r = []; let v, $1; for ($1 of $it($x)) { v = $1; $r.push($mul(v, $m.get(pr, "scale", 1.0))); } return $r; })(propinfo.size($g(pr, "prop"))))]]);
if ($T($m.get(pr, "path"))) { $s(lp, "path", (($x) => { const $r = []; let k, $1; for ($1 of $it($x)) { k = $1; $r.push($b.tuple($add([($T($b.isinstance($g(k, 0), $b.str)) ? at($g(k, 0)) : at($g(k, 0)))], (($x) => { const $r = []; let v, $1; for ($1 of $it($x)) { v = $1; $r.push($b.float(v)); } return $r; })($sl(k, 1, null, null))))); } return $r; })($g(pr, "path")));
for ($147 of $it($b.range($b.len($g(lp, "path"))))) { k_ = $147; if (($b.len($g($g(lp, "path"), k_)) === 4)) { $s($g(lp, "path"), k_, $add($g($g(lp, "path"), k_), [pz]));
}
}
}
if ((($m.get(pr, "show") != null) || ($m.get(pr, "hide") != null))) { sh = (($m.get(pr, "show") != null) ? at($g(pr, "show")) : 0.0);
$s(lp, "vis", $add([[0.0, (sh <= 0.0)]], ((sh > 0) ? [[sh, true]] : [])));
if (($m.get(pr, "hide") != null)) { $m.append($g(lp, "vis"), [at($g(pr, "hide")), false]);
}
}
$m.append(S.props, lp);
continue;
}
nm = $m.get(pr, "name");
said = ($T($148 = $b.bool(nm)) ? $b.any((($x) => { const $r = []; let w, $1; for ($1 of $it($x)) { w = $1; $r.push(re.search($fmt("\\b%s", re.escape(w), false), $m.lower($g(b, "text")))); } return $r; })($m.split($m.lower(nm)))) : $148);
$m.append(S.props, $D([["kind", "box"], ["pos", $b.tuple($g(pr, "pos"))], ["size", $b.tuple($g(pr, "size"))], ["color", $m.get(pr, "color", "#a3a2a5")], ["yaw", $m.get(pr, "yaw", 0)], ["name", nm], ["said", said]]));
}
info = setinfo.get(S.set);
life = $m.get(b, "life", ($T($m.get(info, "lanes")) ? [4, 2] : [0, 0]));
if (($T($g(life, 0)) || $T($g(life, 1)))) { xs = ($T($149 = (($x) => { const $r = []; let a, $1; for ($1 of $it($x)) { a = $1; $r.push(a.value("root.x", 0)); } return $r; })($m.values(actors))) ? $149 : [0]);
ys = ($T($150 = (($x) => { const $r = []; let a, $1; for ($1 of $it($x)) { a = $1; $r.push(a.value("root.y", 0)); } return $r; })($m.values(actors))) ? $150 : [0]);
ko = [($b.min(xs) - 8), ($b.min(ys) - 4), ($b.max(xs) + 8), ($b.max(ys) + 4)];
avoid = $b.tuple($b.set($m.values(cast)));
if ($T($g(life, 0))) { ($151 = crowd, $ck($151.walkers, $151, [S, 0.0, dur], [["n", $g(life, 0)], ["seed", (11 + i)], ["keep_out", ko], ["avoid", avoid]]));
}
if ($T($g(life, 1))) { ($152 = crowd, $ck($152.groups, $152, [S, 0.0, dur], [["n", $g(life, 1)], ["seed", (61 + i)], ["avoid", avoid]]));
}
}
if (($m.get(b, "bus") != null)) { $ck(bus_pass, null, [S, at($g(b, "bus"))], [["direction", $m.get(b, "bus_dir", 1)]]);
}
for ($153 of $it($m.get(b, "sfx", []))) { $154 = $un($153, -1); name = $154[0]; tt = $154[1]; g = $154[2]; du = $154.slice(3, $154.length - 0); ($155 = S, $ck($155.effect, $155, [at(tt), "sfx"], [["name", name], ["gain", g], ...$ent(($T(du) ? $D([["dur", $g(du, 0)]]) : $D([])))]));
}
group = $b.list($m.values(actors));
if ($T($m.get(b, "shots"))) { for ($156 of $it($g(b, "shots"))) { sh = $156; on = $m.get(sh, "on");
if ($T($b.isinstance(on, $b.dict))) { px = ($157 = S, $ck($157.actor, $157, [$fmt("_spot%d", $b.len(S.actors), false)], [["avatar", "red"], ["x", $g(on, "x")], ["y", $g(on, "y")], ["yaw", $m.get(on, "yaw", 0)]]));
px.visible = [[0.0, false]];
px.extra = false;
($158 = SI, $ck($158.hold, $158, [px, 0.0, dur], [["kind", "dead"]]));
subj = px;
sh = $D([...$ent(sh), ...[["size", ($in($m.get(sh, "size"), ["close", null]) ? "medium" : $g(sh, "size"))], ["height", (($m.get(sh, "height") === "ground") ? "chest" : $m.get(sh, "height", "chest"))]]]);
} else { _res = $f((n) => { let pn, pr, $1, $2, $3; if (($T($b.isinstance(n, $b.str)) && $T($m.startswith(n, "prop:")))) { pn = $m.lower($sl(n, 5, null, null));
for ($1 of $it(S.props)) { pr = $1; if ($in(pn, [$m.lower(($T($2 = $m.get(pr, "name")) ? $2 : "")), $m.lower(($T($3 = $m.get(pr, "prop")) ? $3 : ""))])) { return $D([["pos", $g(pr, "pos")], ["size", $g(pr, "size")], ["yaw", $m.get(pr, "yaw", 0)]]);
}
}
throw $b.ValueError($fmt("beat %d: shot on unknown prop %r", [i, n], true));
}
return $g(actors, n);
 }, ["n"]);
subj = ($T($b.isinstance(on, $b.list)) ? (($x) => { const $r = []; let n, $1; for ($1 of $it($x)) { n = $1; $r.push(_res(n)); } return $r; })(on) : ($T(on) ? _res(on) : group));
}
t = at($m.get(sh, "at", 0.0));
t = ((t < 0.06) ? 0.0 : t);
subj_list = ($T($b.isinstance(subj, $b.list)) ? subj : [subj]);
others = (($x) => { const $r = []; let x, $1; for ($1 of $it($x)) { x = $1; if (!!$in(x, subj_list)) continue; $r.push(x); } return $r; })($m.values(actors));
c = null;
base_az = $m.get(sh, "az", 0);
for ($159 of $it([0, 45, (-45), 90, (-90), 135, (-135)])) { daz = $159; c = ($160 = C, $ck($160.shot, $160, [S, t, subj], [["size", $m.get(sh, "size", "medium")], ["height", $m.get(sh, "height", "chest")], ["az", $add(base_az, daz)], ["move", $m.get(sh, "move", "push")], ["amount", $m.get(sh, "amount", 0.25)], ["follow", $m.get(sh, "follow", false)], ["pose_t", ($in("pose_at", sh) ? at($g(sh, "pose_at")) : null)], ["world_az", $m.get(sh, "world_az", false)]]));
if ((!$T(others) || !$T(_blocked(S, t, others)))) { break;
}
$m.pop(S.cuts);
c = null;
}
if ((c == null)) { c = ($161 = C, $ck($161.shot, $161, [S, t, subj], [["size", $m.get(sh, "size", "medium")], ["height", $m.get(sh, "height", "chest")], ["az", base_az], ["move", $m.get(sh, "move", "push")], ["amount", $m.get(sh, "amount", 0.25)], ["follow", $m.get(sh, "follow", false)], ["world_az", $m.get(sh, "world_az", false)]]));
}
if ($in("kick", sh)) { C.kick(c, at($g(sh, "kick")));
}
if ($in("punch", sh)) { C.punch(c, at($g(sh, "punch")), $m.get(sh, "punch_amount", 0.13));
}
if ($in("shake", sh)) { ($162 = C, $ck($162.shake, $162, [c, at($g($g(sh, "shake"), 0)), at($g($g(sh, "shake"), 1))], [["amp", $m.get(sh, "shake_amp")]]));
}
}
} else { _auto_shots(S, i, group, falls, walkers, reactions, dur);
}
return S;
 }, ["plan", "i"]);
_blocked = (($d0) => $f((S, t, others, samples = $d0) => { let L2, c, cam, d, dt, o, p, q, tg, u, $1, $2, $3, $4, $5; for ($1 of $it(samples)) { dt = $1; try { cam = S.camera_at($add(t, dt)).sample($add(t, dt));
} catch ($e) { if ($is($e, $b.Exception)) { return false;
} else throw $e; }
$2 = $g(cam, "pos"); $3 = $m.get(cam, "target"); c = $2; tg = $3;
if ((tg == null)) { continue;
}
d = (($x) => { const $r = []; let k, $1; for ($1 of $it($x)) { k = $1; $r.push($sub($g(tg, k), $g(c, k))); } return $r; })($b.range(3));
L2 = ($T($4 = $b.sum((($x) => { const $r = []; let v, $1; for ($1 of $it($x)) { v = $1; $r.push($mul(v, v)); } return $r; })(d))) ? $4 : 1e-09);
for ($5 of $it(others)) { o = $5; if (!$T(o.visible_at($add(t, dt)))) { continue;
}
p = [o.value("root.x", $add(t, dt)), o.value("root.y", $add(t, dt)), (2.6 - $b.getattr(o, "sink_start", 0.0))];
u = ($b.sum((($x) => { const $r = []; let k, $1; for ($1 of $it($x)) { k = $1; $r.push($mul($sub($g(p, k), $g(c, k)), $g(d, k))); } return $r; })($b.range(3))) / L2);
if (!((0.05 < u) && (u < 0.9))) { continue;
}
q = (($x) => { const $r = []; let k, $1; for ($1 of $it($x)) { k = $1; $r.push($add($g(c, k), $mul($g(d, k), u))); } return $r; })($b.range(3));
if ((Math.pow($b.sum((($x) => { const $r = []; let k, $1; for ($1 of $it($x)) { k = $1; $r.push(Math.pow($sub($g(p, k), $g(q, k)), 2)); } return $r; })($b.range(3))), 0.5) < 1.5)) { return true;
}
}
}
return false;
 }, ["S", "t", "others", "samples"]))([0.05, 0.5]);
_auto_shots = $f((S, i, group, falls, walkers, reactions, dur) => { let a, az, c, cuts, fall, filled, height, hook, k, nxt, out, r, sh, size, subj, t, walker, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14; cuts = [0.0];
for ($1 of $it(falls)) { $2 = $un($1, 2); t = $2[0]; a = $2[1]; $m.append(cuts, $b.max(0.0, (t - 0.35)));
}
for ($3 of $it(reactions)) { $4 = $un($3, 2); t = $4[0]; a = $4[1]; $m.append(cuts, $b.max(0.0, (t - 0.05)));
}
cuts = $b.sorted($b.set((($x) => { const $r = []; let c, $1; for ($1 of $it($x)) { c = $1; if (!($cmp(c, (dur - 0.4)) < 0)) continue; $r.push($b.round(c, 2)); } return $r; })(cuts)));
filled = [];
for ($5 of $it($b.enumerate(cuts))) { $6 = $un($5, 2); k = $6[0]; c = $6[1]; nxt = (((k + 1) < $b.len(cuts)) ? $g(cuts, (k + 1)) : dur);
$m.append(filled, c);
while (($sub(nxt, $g(filled, (-1))) > 2.2)) { $m.append(filled, $add($g(filled, (-1)), $b.min(2.0, ($sub(nxt, $g(filled, (-1))) / 2))));
}
}
out = [];
for ($7 of $it(filled)) { c = $7; if ((!$T(out) || ($sub(c, $g(out, (-1))) > 0.45))) { $m.append(out, c);
}
}
for ($8 of $it($b.enumerate(out))) { $9 = $un($8, 2); k = $9[0]; c = $9[1]; fall = $b.next((($x) => { const $r = []; let a, t, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); t = $2[0]; a = $2[1]; if (!(($cmp(c, t) <= 0) && ($cmp(t, (c + 1.0)) < 0))) continue; $r.push([t, a]); } return $r; })(falls), null);
walker = $b.next((($x) => { const $r = []; let a, t, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); t = $2[0]; a = $2[1]; if (!($cmp(t, (c + 0.3)) <= 0)) continue; $r.push(a); } return $r; })(walkers), null);
if ($T(fall)) { sh = ($10 = C, $ck($10.shot, $10, [S, c, $g(fall, 1)], [["size", "wide"], ["height", "ground"], ["az", ($T($mod(k, 2)) ? 50 : (-50))], ["move", "hold"], ["pose_t", ($g(fall, 0) + 0.3)]]));
C.kick(sh, $g(fall, 0));
continue;
}
$11 = $un($g(AUTO, $mod($add($mul(i, 3), k), $b.len(AUTO))), 3); size = $11[0]; height = $11[1]; az = $11[2];
subj = ($T($12 = walker) ? $12 : ((($b.len(group) > 1) && (size !== "close")) ? group : ($T(group) ? $g(group, 0) : null)));
if ((subj == null)) { continue;
}
hook = ($T($13 = (i === 0)) ? (k === 0) : $13);
sh = ($14 = C, $ck($14.shot, $14, [S, c, subj], [["size", ($T(hook) ? "medium" : size)], ["height", height], ["az", az], ["move", "push"], ["amount", ($T(hook) ? 0.45 : 0.25)], ["follow", $b.bool(walker)]]));
r = $b.next((($x) => { const $r = []; let a, t, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); t = $2[0]; a = $2[1]; if (!(($cmp(c, t) <= 0) && ($cmp(t, (c + 1.0)) < 0))) continue; $r.push(t); } return $r; })(reactions), null);
if ((r != null)) { C.punch(sh, r, 0.13);
}
}
 }, ["S", "i", "group", "falls", "walkers", "reactions", "dur"]);
load = $f((clip) => { let build, plan, segs; plan = Plan(clip);
segs = plan.segments();
build = $f((index = null) => { let i; i = ((index == null) ? $b.int($m.get(os.environ, "SEG", "0")) : index);
return build_beat(plan, i);
 }, ["index"]);
return [FPS, segs, frames_of, build];
 }, ["clip"]);
});
$modulo("picture_check", ($M) => { let HERE, RENDERABLE_HELD, VOCAB, _evidence, _words, bad, check_beat, check_plan, i, json, m, need, os, p, propinfo, re, s, sys, w, why, word, x;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get HERE() { return HERE; }, set HERE(v) { HERE = v; }, get RENDERABLE_HELD() { return RENDERABLE_HELD; }, set RENDERABLE_HELD(v) { RENDERABLE_HELD = v; }, get VOCAB() { return VOCAB; }, set VOCAB(v) { VOCAB = v; }, get _evidence() { return _evidence; }, set _evidence(v) { _evidence = v; }, get _words() { return _words; }, set _words(v) { _words = v; }, get bad() { return bad; }, set bad(v) { bad = v; }, get check_beat() { return check_beat; }, set check_beat(v) { check_beat = v; }, get check_plan() { return check_plan; }, set check_plan(v) { check_plan = v; }, get i() { return i; }, set i(v) { i = v; }, get json() { return json; }, set json(v) { json = v; }, get m() { return m; }, set m(v) { m = v; }, get need() { return need; }, set need(v) { need = v; }, get os() { return os; }, set os(v) { os = v; }, get p() { return p; }, set p(v) { p = v; }, get propinfo() { return propinfo; }, set propinfo(v) { propinfo = v; }, get re() { return re; }, set re(v) { re = v; }, get s() { return s; }, set s(v) { s = v; }, get sys() { return sys; }, set sys(v) { sys = v; }, get w() { return w; }, set w(v) { w = v; }, get why() { return why; }, set why(v) { why = v; }, get word() { return word; }, set word(v) { word = v; }, get x() { return x; }, set x(v) { x = v; }, }));
json = $imp("json");
os = $imp("os");
re = $imp("re");
HERE = os.path.dirname(os.path.abspath("/bounce/tools/picture_check.py"));
VOCAB = $g(json.load($ck($b.open, null, [$m.join(os.path, HERE, "..", "core", "picture_words.json")], [["encoding", "utf8"]])), "entries");
sys = $imp("sys");
propinfo = $imp("propinfo");
RENDERABLE_HELD = $b.set(propinfo.HAND);
_evidence = $f((b) => { let _n, d, ev, life, nm, p, st, style, tk, v, $1, $2, $3, $4, $5, $6, $7; ev = $b.set();
$m.add(ev, $add("set:", $m.get(b, "set", "")));
for ($1 of $it($m.get(b, "props", []))) { p = $1; for ($2 of $it($sub($b.set([$m.get(p, "name"), $m.get(p, "prop")]), $b.set([null])))) { nm = $2; $m.add(ev, $add("prop:", $m.lower(nm)));
if (($T($m.get(p, "prop")) || ($m.get(p, "kind") === "model") || $T($m.get(p, "model")))) { $m.add(ev, $add("model:", $m.lower(nm)));
}
}
if ($in($m.get(p, "prop"), ["homework", "homework_desk"])) { $m.add(ev, "prop:homework");
}
}
for ($3 of $it($m.get(b, "do", []))) { d = $3; v = $m.get(d, "do");
$m.add(ev, $add("verb:", $b.str(v)));
if ((v === "hold")) { $m.add(ev, $add("held:", $m.get(d, "item", "phone")));
$m.add(ev, "held:*");
}
if ((v === "selfie")) { $m.add(ev, "held:phone");
if ($T($m.get(d, "sink", 0.3))) { $m.add(ev, "verb:sink");
}
}
if ((v === "photo")) { $m.add(ev, $add("held:", $m.get(d, "item", "camera")));
}
if ($T($m.get(d, "face"))) { $m.add(ev, $add("face:", $g(d, "face")));
}
if (((v === "sit") && $T($m.startswith($b.str($m.get(d, "on", "")), "swing")))) { $m.update(ev, $b.set(["verb:swing", "prop:swing"]));
}
if ((v === "sleep")) { $m.update(ev, $b.set(["verb:lie", "face:sleep"]));
}
if (($in(v, ["eat", "give"]) && $T($m.get(d, "item")))) { $m.add(ev, $add("held:", $g(d, "item")));
$m.add(ev, "held:*");
}
if ((v === "ride")) { $m.add(ev, "prop:bike");
}
if ((v === "bug")) { st = $b.float($m.get(d, "to", 1));
$m.update(ev, $or($or($b.set(["bug:spots"]), ((st >= 2) ? $b.set(["bug:antennae"]) : $b.set())), ((st >= 3) ? $b.set(["bug:wings"]) : $b.set())));
}
if ((v === "draw")) { $m.update(ev, $b.set([$add("held:", $m.get(d, "item", "marker")), "held:*"]));
}
if ((v === "scoop")) { $m.update(ev, $b.set(["verb:carry", "held:*"]));
}
}
for ($4 of $it($m.items(($T($5 = $m.get(b, "bugs")) ? $5 : $D([]))))) { $6 = $un($4, 2); _n = $6[0]; st = $6[1]; st = $b.float(st);
if ((st > 0)) { $m.update(ev, $or($or($b.set(["bug:spots"]), ((st >= 2) ? $b.set(["bug:antennae"]) : $b.set())), ((st >= 3) ? $b.set(["bug:wings"]) : $b.set())));
}
}
if ($T($m.get(b, "flying"))) { $m.add(ev, "verb:fly");
}
if ($T($m.get(b, "signs"))) { $m.add(ev, "sign");
}
for ($7 of $it($m.get(b, "turkeys", []))) { tk = $7; style = $b.str($m.get(tk, "style", "turkey"));
$m.add(ev, $add("creature:", style));
$m.add(ev, $add("creature:", $g($m.partition(style, ":"), 0)));
if ($T($m.get(tk, "walk"))) { $m.update(ev, (($m.get(tk, "speed", 5.5) > 7) ? $b.set(["verb:walk", "verb:run"]) : $b.set(["verb:walk"])));
}
if ($in($g($m.partition(style, ":"), 0), ["beetle", "ladybug", "firefly", "cootie", "queen"])) { $m.add(ev, "creature:bug");
}
}
if (($m.get(b, "bus") != null)) { $m.add(ev, "bus");
}
life = $m.get(b, "life", [0, 0]);
if (($T($m.get(b, "followers")) || ($T(life) && ($b.sum(life) >= 6)))) { $m.add(ev, "crowd");
}
return ev;
 }, ["b"]);
_words = $f((text) => { return (($x) => { const $r = []; let w, $1; for ($1 of $it($x)) { w = $1; $r.push(w); } return $r; })(re.findall("[a-z][a-z'\\-]*", $m.lower(text)));
 }, ["text"]);
check_beat = $f((b) => { let d, e, ev, hit, key, missing, ok, p, waive, waived, warn, words, $1, $2, $3, $4, $5, $6, $7; ev = _evidence(b);
words = $b.set(_words($g(b, "text")));
waive = (($x) => { const $r = $D(); let k, v, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); k = $2[0]; v = $2[1]; $r.set($m.lower(k), v); } return $r; })($m.items(($T($1 = $m.get(b, "not_shown")) ? $1 : $D([]))));
$2 = []; $3 = []; $4 = []; missing = $2; waived = $3; warn = $4;
for ($5 of $it(VOCAB)) { e = $5; hit = $b.next((($x) => { const $r = []; let w, $1; for ($1 of $it($x)) { w = $1; if (!$in(w, words)) continue; $r.push(w); } return $r; })($g(e, "words")), null);
if ((hit == null)) { continue;
}
ok = $b.any((($x) => { const $r = []; let need, $1; for ($1 of $it($x)) { need = $1; $r.push($b.all((($x) => { const $r = []; let part, $1; for ($1 of $it($x)) { part = $1; $r.push($in(part, ev)); } return $r; })($m.split(need, "+")))); } return $r; })($g(e, "need")));
if ($T(ok)) { continue;
}
key = $b.next((($x) => { const $r = []; let w, $1; for ($1 of $it($x)) { w = $1; if (!$in(w, waive)) continue; $r.push(w); } return $r; })($g(e, "words")), null);
if ($T(key)) { $m.append(waived, [hit, $g(waive, key)]);
} else { $m.append(missing, [hit, $m.join(" or ", $g(e, "need"))]);
}
}
for ($6 of $it($m.get(b, "do", []))) { d = $6; if ((($m.get(d, "do") === "hold") && !$in($m.get(d, "item", "phone"), RENDERABLE_HELD))) { $m.append(warn, $fmt("held item %r is not built in the renderer yet (only %s)", [$m.get(d, "item"), $b.sorted(RENDERABLE_HELD)], true));
}
}
for ($7 of $it($m.get(b, "props", []))) { p = $7; if (($T($m.get(p, "name")) && !($T($m.get(p, "prop")) || ($m.get(p, "kind") === "model") || $T($m.get(p, "model"))))) { $m.append(warn, $fmt("prop %r is a plain box (looks like a placeholder)", $g(p, "name"), false));
}
}
return [missing, waived, warn];
 }, ["b"]);
check_plan = $f((plan) => { let b, i, m, out, w, x, $1, $2, $3; out = [];
for ($1 of $it($b.enumerate($g(plan, "beats")))) { $2 = $un($1, 2); i = $2[0]; b = $2[1]; $3 = $un(check_beat(b), 3); m = $3[0]; w = $3[1]; x = $3[2];
$m.append(out, [i, m, w, x]);
}
return out;
 }, ["plan"]);
});
$modulo("shot_check", ($M) => { let ASPECT, _creatures, _cross, _dot, _inside, _norm, _prop_at, _prop_boxes, _seg_box, _shot_problems, _sub, _visible_prop, check, math;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get ASPECT() { return ASPECT; }, set ASPECT(v) { ASPECT = v; }, get _creatures() { return _creatures; }, set _creatures(v) { _creatures = v; }, get _cross() { return _cross; }, set _cross(v) { _cross = v; }, get _dot() { return _dot; }, set _dot(v) { _dot = v; }, get _inside() { return _inside; }, set _inside(v) { _inside = v; }, get _norm() { return _norm; }, set _norm(v) { _norm = v; }, get _prop_at() { return _prop_at; }, set _prop_at(v) { _prop_at = v; }, get _prop_boxes() { return _prop_boxes; }, set _prop_boxes(v) { _prop_boxes = v; }, get _seg_box() { return _seg_box; }, set _seg_box(v) { _seg_box = v; }, get _shot_problems() { return _shot_problems; }, set _shot_problems(v) { _shot_problems = v; }, get _sub() { return _sub; }, set _sub(v) { _sub = v; }, get _visible_prop() { return _visible_prop; }, set _visible_prop(v) { _visible_prop = v; }, get check() { return check; }, set check(v) { check = v; }, get math() { return math; }, set math(v) { math = v; }, }));
math = $imp("math");
ASPECT = (9 / 16.0);
_sub = $f((a, b) => { return (($x) => { const $r = []; let k, $1; for ($1 of $it($x)) { k = $1; $r.push($sub($g(a, k), $g(b, k))); } return $r; })($b.range(3));
 }, ["a", "b"]);
_dot = $f((a, b) => { return $b.sum((($x) => { const $r = []; let k, $1; for ($1 of $it($x)) { k = $1; $r.push($mul($g(a, k), $g(b, k))); } return $r; })($b.range(3)));
 }, ["a", "b"]);
_norm = $f((a) => { let n, $1; n = ($T($1 = math.sqrt(_dot(a, a))) ? $1 : 1e-09);
return (($x) => { const $r = []; let x, $1; for ($1 of $it($x)) { x = $1; $r.push((x / n)); } return $r; })(a);
 }, ["a"]);
_cross = $f((a, b) => { return [$sub($mul($g(a, 1), $g(b, 2)), $mul($g(a, 2), $g(b, 1))), $sub($mul($g(a, 2), $g(b, 0)), $mul($g(a, 0), $g(b, 2))), $sub($mul($g(a, 0), $g(b, 1)), $mul($g(a, 1), $g(b, 0)))];
 }, ["a", "b"]);
_seg_box = $f((p, q, lo, hi) => { let a, b, d, k, t0, t1, $1, $2, $3, $4, $5, $6, $7, $8, $9; $1 = 0.0; $2 = 1.0; t0 = $1; t1 = $2;
for ($3 of $it($b.range(3))) { k = $3; d = $sub($g(q, k), $g(p, k));
if (($b.abs(d) < 1e-09)) { if ((($cmp($g(p, k), $g(lo, k)) < 0) || ($cmp($g(p, k), $g(hi, k)) > 0))) { return null;
}
continue;
}
$4 = ($sub($g(lo, k), $g(p, k)) / d); $5 = ($sub($g(hi, k), $g(p, k)) / d); a = $4; b = $5;
if (($cmp(a, b) > 0)) { $6 = b; $7 = a; a = $6; b = $7;
}
$8 = $b.max(t0, a); $9 = $b.min(t1, b); t0 = $8; t1 = $9;
if (($cmp(t0, t1) > 0)) { return null;
}
}
return t0;
 }, ["p", "q", "lo", "hi"]);
_inside = $f((p, lo, hi) => { return $b.all((($x) => { const $r = []; let k, $1, $2; for ($1 of $it($x)) { k = $1; $r.push((($cmp($g(lo, k), ($2 = $g(p, k))) < 0) && ($cmp($2, $g(hi, k)) < 0))); } return $r; })($b.range(3)));
 }, ["p", "lo", "hi"]);
_prop_at = $f((p, t) => { let a, b, ks, u, val, x, y, yaw, z, $1, $2, $3, $4; $1 = $un($g(p, "pos"), 3); x = $1[0]; y = $1[1]; z = $1[2];
yaw = $m.get(p, "yaw", 0.0);
ks = $ck($b.sorted, null, [($T($2 = $m.get(p, "path")) ? $2 : [])], [["key", $f((k) => { return $g(k, 0);
 }, ["k"])]]);
if (!$T(ks)) { return [x, y, z, yaw];
}
val = $f((k) => { return [$g(k, 1), $g(k, 2), (($b.len(k) > 4) ? $g(k, 4) : z), $g(k, 3)];
 }, ["k"]);
if (($cmp(t, $g($g(ks, 0), 0)) <= 0)) { return val($g(ks, 0));
}
for ($3 of $it($b.zip(ks, $sl(ks, 1, null, null)))) { $4 = $un($3, 2); a = $4[0]; b = $4[1]; if ((($cmp($g(a, 0), t) <= 0) && ($cmp(t, $g(b, 0)) <= 0))) { u = ($sub(t, $g(a, 0)) / $b.max(1e-06, $sub($g(b, 0), $g(a, 0))));
return $b.tuple((($x) => { const $r = []; let va, vb, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); va = $2[0]; vb = $2[1]; $r.push($add(va, $mul($sub(vb, va), u))); } return $r; })($b.zip(val(a), val(b))));
}
}
return val($g(ks, (-1)));
 }, ["p", "t"]);
_visible_prop = $f((p, t) => { let on, tv, vis, $1, $2, $3; vis = true;
for ($1 of $it(($T($2 = $m.get(p, "vis")) ? $2 : [[0.0, true]]))) { $3 = $un($1, 2); tv = $3[0]; on = $3[1]; if (($cmp(t, tv) >= 0)) { vis = on;
}
}
return vis;
 }, ["p", "t"]);
_prop_boxes = $f((S, t) => { let out, p, sx, sy, sz, x, y, yaw, z, $1, $2, $3, $4, $5, $6; out = [];
for ($1 of $it(S.props)) { p = $1; if (($in($m.get(p, "kind"), ["box", "lib"]) && $T(_visible_prop(p, t)))) { $2 = $un(_prop_at(p, t), 4); x = $2[0]; y = $2[1]; z = $2[2]; yaw = $2[3];
$3 = $un($g(p, "size"), 3); sx = $3[0]; sy = $3[1]; sz = $3[2];
if (($b.abs(($mod((yaw + 45), 180) - 45)) > 45)) { $4 = sy; $5 = sx; sx = $4; sy = $5;
}
if ((sz < 0.3)) { continue;
}
$m.append(out, [$add(($T($6 = $m.get(p, "name")) ? $6 : "prop"), $fmt("@(%.0f,%.0f)", [x, y], true)), [(x - (sx / 2)), (y - (sy / 2)), z], [(x + (sx / 2)), (y + (sy / 2)), $add(z, sz)]]);
}
}
return out;
 }, ["S", "t"]);
_creatures = $f((S, t) => { let a, b, cur, h, ks, on, out, p, sc, tv, u, vis, x, y, z, $1, $2, $3, $4, $5, $6, $7, $8; out = [];
for ($1 of $it(S.props)) { p = $1; if (($m.get(p, "kind") !== "turkey")) { continue;
}
vis = true;
for ($2 of $it($m.get(p, "vis", [[0.0, true]]))) { $3 = $un($2, 2); tv = $3[0]; on = $3[1]; if (($cmp(t, tv) >= 0)) { vis = on;
}
}
if (!$T(vis)) { continue;
}
ks = $ck($b.sorted, null, [($T($4 = $m.get(p, "path")) ? $4 : [[0.0, $g($g(p, "pos"), 0), $g($g(p, "pos"), 1), 0.0, 0.0]])], [["key", $f((k) => { return $g(k, 0);
 }, ["k"])]]);
cur = $g(ks, 0);
for ($5 of $it($b.zip(ks, $sl(ks, 1, null, null)))) { $6 = $un($5, 2); a = $6[0]; b = $6[1]; if ((($cmp($g(a, 0), t) <= 0) && ($cmp(t, $g(b, 0)) <= 0))) { u = ($sub(t, $g(a, 0)) / $b.max(1e-06, $sub($g(b, 0), $g(a, 0))));
cur = (($b.len(a) > 4) ? $b.tuple((($x) => { const $r = []; let i, $1; for ($1 of $it($x)) { i = $1; $r.push($add($g(a, i), $mul($sub($g(b, i), $g(a, i)), u))); } return $r; })($b.range(5))) : a);
break;
}
if (($cmp(t, $g(b, 0)) > 0)) { cur = b;
}
}
$7 = $g(cur, 1); $8 = $g(cur, 2); x = $7; y = $8;
z = (($b.len(cur) > 4) ? $g(cur, 4) : 0.0);
sc = $m.get(p, "scale", 1.0);
h = [$mul(1.1, sc), $mul(1.1, sc), $mul(3.2, sc)];
$m.append(out, [$m.get(p, "style", "turkey"), [$sub(x, $g(h, 0)), $sub(y, $g(h, 1)), z], [$add(x, $g(h, 0)), $add(y, $g(h, 1)), $add(z, $g(h, 2))]]);
}
return out;
 }, ["S", "t"]);
_shot_problems = $f((S, t, cam, subj, others) => { let ang, b, depth, f, fov, frac, fwd, head, hi, lo, lying, name, o, ob, out, p, rel, right, s, span, tgt, th, touching, u, up, v, xv, yaw, yv, zlo, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10; s = cam.sample(t);
$1 = $b.list($g(s, "pos")); $2 = $b.list($g(s, "target")); $3 = $g(s, "fov"); p = $1; tgt = $2; fov = $3;
b = subj.bounds(t);
head = $b.list($g(b, "head"));
out = [];
fwd = _norm(_sub(tgt, p));
right = _norm(_cross(fwd, [0, 0, 1]));
up = _cross(right, fwd);
rel = _sub(head, p);
depth = _dot(rel, fwd);
th = math.tan((math.radians(fov) / 2));
if ((depth <= 0.1)) { return [$fmt("EDGE: %s is behind the camera", subj.name, false)];
}
yv = ((_dot(rel, up) / $mul(depth, th)) / 2);
xv = ((_dot(rel, right) / $mul($mul(depth, th), ASPECT)) / 2);
if ((($b.abs(yv) > 0.47) || ($b.abs(xv) > 0.47))) { $m.append(out, $fmt("EDGE: %s's head is out of frame", subj.name, false));
} else { if (($b.abs(xv) > 0.36)) { $m.append(out, $fmt("EDGE: %s's head is at the frame edge", subj.name, false));
}
}
zlo = $b.max($g($g(b, "min"), 2), 0.0);
span = $sub($g(b, "top"), zlo);
lying = ($T($4 = ($sub($g($g(b, "max"), 2), $g($g(b, "min"), 2)) < 3.0)) ? ($g($g(b, "min"), 2) > (-0.3)) : $4);
frac = (span / $mul($mul(depth, 2), th));
if (($g(b, "top") < 0.3)) { return out;
}
if (((frac < 0.12) && !$T(lying))) { $m.append(out, $fmt("TINY: %s fills %d%% of the frame height", [subj.name, $b.round($mul(frac, 100))], true));
}
if (!$T(lying)) { yaw = $g(subj.world(t), "yaw");
f = [(-math.sin(yaw)), math.cos(yaw)];
v = _norm([$sub($g(p, 0), $g(head, 0)), $sub($g(p, 1), $g(head, 1)), 0.0]);
ang = math.degrees(math.acos($b.max((-1), $b.min(1, $add($mul($g(f, 0), $g(v, 0)), $mul($g(f, 1), $g(v, 1)))))));
if ((ang > 70)) { $m.append(out, $fmt("BACK: %s faces %d deg away from the lens (side/back of the head)", [subj.name, ang], true));
}
}
for ($5 of $it(others)) { o = $5; if (!$T(o.visible_at(t))) { continue;
}
ob = ($6 = o, $ck($6.bounds, $6, [t], [["hair", 0.0]]));
$7 = (($x) => { const $r = []; let v, $1; for ($1 of $it($x)) { v = $1; $r.push((v + 0.15)); } return $r; })($g(ob, "min")); $8 = (($x) => { const $r = []; let v, $1; for ($1 of $it($x)) { v = $1; $r.push((v - 0.15)); } return $r; })($g(ob, "max")); lo = $7; hi = $8;
if ($T(_inside(p, lo, hi))) { $m.append(out, $fmt("INSIDE: the camera is inside %s", o.name, false));
continue;
}
u = _seg_box(p, head, lo, hi);
touching = $b.any((($x) => { const $r = []; let c0, c1, pair, $1, $2, $3; for ($1 of $it($x)) { $2 = $un($1, 3); pair = $2[0]; c0 = $2[1]; c1 = $2[2]; $r.push(($T($3 = (($cmp(c0, t) <= 0) && ($cmp(t, c1) <= 0))) ? $eq($b.set([o.name, subj.name]), $b.set(pair)) : $3)); } return $r; })($b.getattr(S, "contacts", [])));
if (((u != null) && ((0.02 < u) && (u < 0.9)) && !$T(touching))) { $m.append(out, $fmt("BLOCK: %s stands between the lens and %s", [o.name, subj.name], true));
}
}
for ($9 of $it(_prop_boxes(S, t))) { $10 = $un($9, 3); name = $10[0]; lo = $10[1]; hi = $10[2]; if ($T(_inside(p, lo, hi))) { $m.append(out, $fmt("INSIDE: the camera is inside %s", name, false));
} else { u = _seg_box(p, head, lo, hi);
if (((u != null) && ((0.02 < u) && (u < 0.9)))) { $m.append(out, $fmt("BLOCK: %s is between the lens and %s", [name, subj.name], true));
}
}
}
return out;
 }, ["S", "t", "cam", "subj", "others"]);
check = $f((S, fps = 12) => { let _, a, b, bb, best, c, cam, cast, chi, clo, crowd, crs, cuts, d, ext, fov, fwd, hi, i, info, k, key, lo, m, missing, msgs, n, name, nm, others, ov, p, pr, px_, py_, pz_, rel, right, seen, seen_ok, smp, subj, subs, sx, sy, sz, t, t0, t1, tgt, th, up, worst, x, xv, y, yv, z, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25, $26, $27, $28, $29, $30, $31, $32, $33, $34, $35, $36, $37; S.prepare();
msgs = [];
cuts = $ck($b.sorted, null, [S.cuts], [["key", $f((c) => { return $g(c, 0);
 }, ["c"])]]);
cast = (($x) => { const $r = []; let a, $1; for ($1 of $it($x)) { a = $1; if (!!$T($b.getattr(a, "extra", false))) continue; $r.push(a); } return $r; })(S.actors);
for ($1 of $it($b.enumerate(cuts))) { $2 = $un($1, 2); k = $2[0]; $3 = $un($2[1], 2); t0 = $3[0]; cam = $3[1]; t1 = (((k + 1) < $b.len(cuts)) ? $g($g(cuts, (k + 1)), 0) : S.duration);
info = ($T($4 = $b.getattr(cam, "info", null)) ? $4 : $D([]));
subs = (($x) => { const $r = []; let a, $1; for ($1 of $it($x)) { a = $1; if (!$T(a.visible_at((t0 + 0.05)))) continue; $r.push(a); } return $r; })($m.get(info, "subjects", []));
if (!$T(subs)) { continue;
}
seen = $b.set();
for ($5 of $it(subs)) { subj = $5; others = (($x) => { const $r = []; let a, $1; for ($1 of $it($x)) { a = $1; if (!(a !== subj)) continue; $r.push(a); } return $r; })(cast);
for ($6 of $it([$b.min((t1 - 0.02), (t0 + 0.15)), ($add(t0, t1) / 2)])) { t = $6; for ($7 of $it(_shot_problems(S, t, cam, subj, others))) { m = $7; if ((($b.len(subs) > 1) && $T($m.startswith(m, ["TINY", $fmt("EDGE: %s's head is at", subj.name, false)])))) { continue;
}
key = [$g($m.split(m, ":"), 0), subj.name, $g($m.split(m, " "), 1)];
if (!$in(key, seen)) { $m.add(seen, key);
$m.append(msgs, $fmt("shot %.1f-%.1fs %s", [t0, t1, m], true));
}
}
}
}
}
$8 = $b.set(); $9 = []; seen_ok = $8; missing = $9;
for ($10 of $it(S.props)) { pr = $10; if ((!$in($m.get(pr, "kind"), ["lib", "box"]) || !$T($m.get(pr, "said")))) { continue;
}
$11 = $un([$g(pr, "pos"), $g(pr, "size")], 2); $12 = $un($11[0], 3); x = $12[0]; y = $12[1]; z = $12[2]; $13 = $un($11[1], 3); sx = $13[0]; sy = $13[1]; sz = $13[2];
c = [x, y, (z + (sz / 2))];
if ($T($m.get(pr, "path"))) { c = null;
}
best = 0.0;
for ($14 of $it($b.enumerate(cuts))) { $15 = $un($14, 2); k = $15[0]; $16 = $un($15[1], 2); t0 = $16[0]; cam = $16[1]; t1 = (((k + 1) < $b.len(cuts)) ? $g($g(cuts, (k + 1)), 0) : S.duration);
for ($17 of $it([(t0 + 0.1), ($add(t0, t1) / 2)])) { t = $17; if ($T($m.get(pr, "path"))) { $18 = $un(_prop_at(pr, t), 4); px_ = $18[0]; py_ = $18[1]; pz_ = $18[2]; _ = $18[3];
c = [px_, py_, (pz_ + (sz / 2))];
}
smp = cam.sample(t);
$19 = $g(smp, "pos"); $20 = $g(smp, "target"); $21 = $g(smp, "fov"); p = $19; tgt = $20; fov = $21;
fwd = _norm(_sub(tgt, p));
right = _norm(_cross(fwd, [0, 0, 1]));
up = _cross(right, fwd);
rel = _sub(c, p);
d = _dot(rel, fwd);
if ((d <= 0.2)) { continue;
}
th = math.tan((math.radians(fov) / 2));
yv = ((_dot(rel, up) / $mul(d, th)) / 2);
xv = ((_dot(rel, right) / $mul($mul(d, th), ASPECT)) / 2);
if ((($b.abs(yv) < 0.38) && ($b.abs(xv) < 0.38))) { best = $b.max(best, ($b.max(sx, sy, sz) / $mul($mul(d, 2), th)));
}
}
}
if ((best >= 0.07)) { $m.add(seen_ok, $g(pr, "name"));
} else { if (!$in($g(pr, "name"), missing)) { $m.append(missing, $g(pr, "name"));
}
}
}
for ($22 of $it(missing)) { nm = $22; if (!$in(nm, seen_ok)) { $m.append(msgs, $fmt("PROP: %s is never clearly in frame (the line names it): add a shot on \"prop:%s\"", [nm, nm], true));
}
}
ext = (($x) => { const $r = $b.set(); let q, $1; for ($1 of $it($x)) { q = $1; if (!$T($b.getattr(q, "extra", false))) continue; $r.add(q.name); } return $r; })(S.actors);
crowd = [];
for ($23 of $it(($24 = S, $ck($24.collisions, $24, [], [["skip_extras", false]])))) { $25 = $un($23, 4); t = $25[0]; a = $25[1]; b = $25[2]; ov = $25[3]; if (($in(a, ext) && $in(b, ext))) { crowd.append([ov, a, b, t]);
} else { if (($in(a, ext) || $in(b, ext))) { $m.append(msgs, $fmt("CLIP: %s + %s overlap at %.2fs (%.2f studs)", [a, b, t, ov], true));
}
}
}
if ($T(crowd)) { $26 = $un($b.max(crowd), 4); ov = $26[0]; a = $26[1]; b = $26[2]; t = $26[3];
$m.append(msgs, $fmt("CLIP: %d pairs of extras/crowd members pass through each other (worst %s + %s, %.2f studs at %.2fs): spread the crowd", [$b.len(crowd), a, b, ov, t], true));
}
n = $b.int($b.round($mul(S.duration, fps)));
worst = $D([]);
for ($27 of $it($b.range(n))) { i = $27; t = (i / fps);
crs = _creatures(S, t);
if (!$T(crs)) { continue;
}
for ($28 of $it(S.actors)) { a = $28; if (!$T(a.visible_at(t))) { continue;
}
bb = ($29 = a, $ck($29.bounds, $29, [t], [["hair", 0.0]]));
$30 = (($x) => { const $r = []; let v, $1; for ($1 of $it($x)) { v = $1; $r.push((v + 0.35)); } return $r; })($g(bb, "min")); $31 = (($x) => { const $r = []; let v, $1; for ($1 of $it($x)) { v = $1; $r.push((v - 0.35)); } return $r; })($g(bb, "max")); lo = $30; hi = $31;
for ($32 of $it(crs)) { $33 = $un($32, 3); name = $33[0]; clo = $33[1]; chi = $33[2]; ov = $b.min((($x) => { const $r = []; let q, $1; for ($1 of $it($x)) { q = $1; $r.push($sub($b.min($g(hi, q), $g(chi, q)), $b.max($g(lo, q), $g(clo, q)))); } return $r; })($b.range(3)));
if (((ov > 0.25) && ($cmp(ov, $g($m.get(worst, [a.name, name], [0, 0]), 1)) > 0))) { $s(worst, [a.name, name], [t, ov]);
}
}
}
}
for ($34 of $it($m.items(worst))) { $35 = $un($34, 2); $36 = $un($35[0], 2); a = $36[0]; c = $36[1]; $37 = $un($35[1], 2); t = $37[0]; ov = $37[1]; $m.append(msgs, $fmt("CLIP: %s overlaps a %s at %.2fs (%.2f studs)", [a, c, t, ov], true));
}
return msgs;
 }, ["S", "fps"]);
});
$modulo("foley", ($M) => { let EXTRA, HERE, STEP_GAIN, _att, _frame, _place, math, os, segment, setinfo, sys;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get EXTRA() { return EXTRA; }, set EXTRA(v) { EXTRA = v; }, get HERE() { return HERE; }, set HERE(v) { HERE = v; }, get STEP_GAIN() { return STEP_GAIN; }, set STEP_GAIN(v) { STEP_GAIN = v; }, get _att() { return _att; }, set _att(v) { _att = v; }, get _frame() { return _frame; }, set _frame(v) { _frame = v; }, get _place() { return _place; }, set _place(v) { _place = v; }, get math() { return math; }, set math(v) { math = v; }, get os() { return os; }, set os(v) { os = v; }, get segment() { return segment; }, set segment(v) { segment = v; }, get setinfo() { return setinfo; }, set setinfo(v) { setinfo = v; }, get sys() { return sys; }, set sys(v) { sys = v; }, }));
math = $imp("math");
os = $imp("os");
sys = $imp("sys");
HERE = os.path.dirname(os.path.abspath("/bounce/tools/foley.py"));
setinfo = $imp("setinfo");
STEP_GAIN = $D([["walk", 0.14], ["carry", 0.14], ["stagger", 0.16], ["run", 0.22], ["scurry", 0.11]]);
EXTRA = 0.4;
_frame = $f((bake, t) => { let fps, i; fps = $g(bake, "fps");
i = $b.max(0, $b.min(($b.len($g(bake, "frames")) - 1), $b.int($b.round($mul(t, fps)))));
return $g($g(bake, "frames"), i);
 }, ["bake", "t"]);
_att = $f((fr, actor) => { let c, d, loc, st; st = $m.get($g(fr, "actors"), actor);
if ((!$T(st) || !$T($m.get(st, "vis", true)))) { return [0.0, null];
}
loc = $g(st, "loc");
c = $g($g(fr, "cam"), "pos");
d = math.dist(loc, c);
return [$b.max(0.15, $b.min(1.0, (9.0 / $b.max(0.001, d)))), loc];
 }, ["fr", "actor"]);
segment = $f((bake, base, set_name, prev_set = null) => { let T, a, amb, db, dur, e, fr, fx, g, gg, info, loc, n, name, surf, t, $1, $2, $3; fx = [];
dur = ($b.len($g(bake, "frames")) / $g(bake, "fps"));
for ($1 of $it($m.get(bake, "events", []))) { e = $1; t = $g(e, "t");
if (((t < 0) || ($cmp(t, dur) >= 0))) { continue;
}
fr = _frame(bake, t);
$2 = $un(_att(fr, $g(e, "actor")), 2); a = $2[0]; loc = $2[1];
if (!$T(a)) { continue;
}
g = $mul(a, (($T($m.startswith($g(e, "actor"), "x")) && $T($m.isdigit($sl($g(e, "actor"), 1, null, null)))) ? EXTRA : 1.0));
surf = setinfo.surface(set_name, $g(loc, 0), $g(loc, 1));
T = $b.round($add(base, t), 3);
n = $g(e, "name");
if ((n === "step")) { gg = $mul($m.get(STEP_GAIN, $m.get(e, "gait", "walk"), 0.2), g);
if ((gg >= 0.04)) { $m.append(fx, [T, $add("step_", surf), $b.round(gg, 3)]);
}
} else { if ((n === "impact")) { if (($m.get(e, "what") === "butt")) { $m.append(fx, [T, "hit_soft_light", $b.round($mul(0.5, g), 3)]);
} else { $m.append(fx, [T, "bodyfall", $b.round($mul(0.85, g), 3)]);
$m.append(fx, [T, "punch_light", $b.round($mul(0.25, g), 3)]);
}
} else { if ((n === "flop")) { $m.append(fx, [T, "hit_soft_light", $b.round($mul(0.3, g), 3)]);
} else { if ($in(n, ["hit", "up", "sit"])) { $m.append(fx, [T, "cloth", $b.round($mul(0.35, g), 3)]);
} else { if ((n === "takeoff")) { $m.append(fx, [T, "cloth", $b.round($mul(0.3, g), 3)]);
} else { if ((n === "land")) { $m.append(fx, [T, $add("step_", surf), $b.round($mul($mul(0.35, g), $m.get(e, "heavy", 1.0)), 3)]);
$m.append(fx, [T, "hit_soft_light", $b.round($mul($mul(0.35, g), $m.get(e, "heavy", 1.0)), 3)]);
}
}
}
}
}
}
}
if (((prev_set != null) && !$eq(_place(prev_set), _place(set_name)))) { $m.append(fx, [$b.round(base, 3), "whoosh", 0.2]);
}
info = setinfo.get(set_name);
amb = null;
if ($T($m.get(info, "ambience"))) { $3 = $un($g(info, "ambience"), 2); name = $3[0]; db = $3[1];
amb = [$b.round(base, 3), $b.round($add(base, dur), 3), name, db];
}
return [fx, amb];
 }, ["bake", "base", "set_name", "prev_set"]);
_place = $f((set_name) => { return ($T($m.endswith(set_name, "_night")) ? $sl(set_name, null, (-6), null) : set_name);
 }, ["set_name"]);
});
$modulo("planguard", ($M) => { let AVATARS, B, BEAT, Bad, COLOR, CREATURE, CREATURES, CREATURE_ENTRY, DUR, FACE, FACES, FOLLOW, HAND, HEIGHTS, ITEM, LABEL, LOOKS, LOOPS, MAX_BEATS, MAX_CAST, MAX_ERRORS, MAX_IN_BEAT, MAX_WORDS, MIN_WORDS, PLACED, POSES, PRIVATE, PROPS, ROLE, ROOT, SETS, SFX, SHOT, SIGN, SIZES, SPOT, TEXT, TIME, VERBS, VERB_CHECKS, X, XY, YAW, _avatars, _box, _p, act, action, by_role, catalog, clean_plan, clean_script, either, fields, flag, glob, integer, json, many, math, not_shown, num, one_of, os, pattern, prop, propinfo, re, role, row, setinfo, shot, subject, sys, time_, words, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11;
Object.defineProperties($M, Object.getOwnPropertyDescriptors({ get AVATARS() { return AVATARS; }, set AVATARS(v) { AVATARS = v; }, get B() { return B; }, set B(v) { B = v; }, get BEAT() { return BEAT; }, set BEAT(v) { BEAT = v; }, get Bad() { return Bad; }, set Bad(v) { Bad = v; }, get COLOR() { return COLOR; }, set COLOR(v) { COLOR = v; }, get CREATURE() { return CREATURE; }, set CREATURE(v) { CREATURE = v; }, get CREATURES() { return CREATURES; }, set CREATURES(v) { CREATURES = v; }, get CREATURE_ENTRY() { return CREATURE_ENTRY; }, set CREATURE_ENTRY(v) { CREATURE_ENTRY = v; }, get DUR() { return DUR; }, set DUR(v) { DUR = v; }, get FACE() { return FACE; }, set FACE(v) { FACE = v; }, get FACES() { return FACES; }, set FACES(v) { FACES = v; }, get FOLLOW() { return FOLLOW; }, set FOLLOW(v) { FOLLOW = v; }, get HAND() { return HAND; }, set HAND(v) { HAND = v; }, get HEIGHTS() { return HEIGHTS; }, set HEIGHTS(v) { HEIGHTS = v; }, get ITEM() { return ITEM; }, set ITEM(v) { ITEM = v; }, get LABEL() { return LABEL; }, set LABEL(v) { LABEL = v; }, get LOOKS() { return LOOKS; }, set LOOKS(v) { LOOKS = v; }, get LOOPS() { return LOOPS; }, set LOOPS(v) { LOOPS = v; }, get MAX_BEATS() { return MAX_BEATS; }, set MAX_BEATS(v) { MAX_BEATS = v; }, get MAX_CAST() { return MAX_CAST; }, set MAX_CAST(v) { MAX_CAST = v; }, get MAX_ERRORS() { return MAX_ERRORS; }, set MAX_ERRORS(v) { MAX_ERRORS = v; }, get MAX_IN_BEAT() { return MAX_IN_BEAT; }, set MAX_IN_BEAT(v) { MAX_IN_BEAT = v; }, get MAX_WORDS() { return MAX_WORDS; }, set MAX_WORDS(v) { MAX_WORDS = v; }, get MIN_WORDS() { return MIN_WORDS; }, set MIN_WORDS(v) { MIN_WORDS = v; }, get PLACED() { return PLACED; }, set PLACED(v) { PLACED = v; }, get POSES() { return POSES; }, set POSES(v) { POSES = v; }, get PRIVATE() { return PRIVATE; }, set PRIVATE(v) { PRIVATE = v; }, get PROPS() { return PROPS; }, set PROPS(v) { PROPS = v; }, get ROLE() { return ROLE; }, set ROLE(v) { ROLE = v; }, get ROOT() { return ROOT; }, set ROOT(v) { ROOT = v; }, get SETS() { return SETS; }, set SETS(v) { SETS = v; }, get SFX() { return SFX; }, set SFX(v) { SFX = v; }, get SHOT() { return SHOT; }, set SHOT(v) { SHOT = v; }, get SIGN() { return SIGN; }, set SIGN(v) { SIGN = v; }, get SIZES() { return SIZES; }, set SIZES(v) { SIZES = v; }, get SPOT() { return SPOT; }, set SPOT(v) { SPOT = v; }, get TEXT() { return TEXT; }, set TEXT(v) { TEXT = v; }, get TIME() { return TIME; }, set TIME(v) { TIME = v; }, get VERBS() { return VERBS; }, set VERBS(v) { VERBS = v; }, get VERB_CHECKS() { return VERB_CHECKS; }, set VERB_CHECKS(v) { VERB_CHECKS = v; }, get X() { return X; }, set X(v) { X = v; }, get XY() { return XY; }, set XY(v) { XY = v; }, get YAW() { return YAW; }, set YAW(v) { YAW = v; }, get _avatars() { return _avatars; }, set _avatars(v) { _avatars = v; }, get _box() { return _box; }, set _box(v) { _box = v; }, get _p() { return _p; }, set _p(v) { _p = v; }, get act() { return act; }, set act(v) { act = v; }, get action() { return action; }, set action(v) { action = v; }, get by_role() { return by_role; }, set by_role(v) { by_role = v; }, get catalog() { return catalog; }, set catalog(v) { catalog = v; }, get clean_plan() { return clean_plan; }, set clean_plan(v) { clean_plan = v; }, get clean_script() { return clean_script; }, set clean_script(v) { clean_script = v; }, get either() { return either; }, set either(v) { either = v; }, get fields() { return fields; }, set fields(v) { fields = v; }, get flag() { return flag; }, set flag(v) { flag = v; }, get glob() { return glob; }, set glob(v) { glob = v; }, get integer() { return integer; }, set integer(v) { integer = v; }, get json() { return json; }, set json(v) { json = v; }, get many() { return many; }, set many(v) { many = v; }, get math() { return math; }, set math(v) { math = v; }, get not_shown() { return not_shown; }, set not_shown(v) { not_shown = v; }, get num() { return num; }, set num(v) { num = v; }, get one_of() { return one_of; }, set one_of(v) { one_of = v; }, get os() { return os; }, set os(v) { os = v; }, get pattern() { return pattern; }, set pattern(v) { pattern = v; }, get prop() { return prop; }, set prop(v) { prop = v; }, get propinfo() { return propinfo; }, set propinfo(v) { propinfo = v; }, get re() { return re; }, set re(v) { re = v; }, get role() { return role; }, set role(v) { role = v; }, get row() { return row; }, set row(v) { row = v; }, get setinfo() { return setinfo; }, set setinfo(v) { setinfo = v; }, get shot() { return shot; }, set shot(v) { shot = v; }, get subject() { return subject; }, set subject(v) { subject = v; }, get sys() { return sys; }, set sys(v) { sys = v; }, get time_() { return time_; }, set time_(v) { time_ = v; }, get words() { return words; }, set words(v) { words = v; }, }));
glob = $imp("glob");
json = $imp("json");
math = $imp("math");
os = $imp("os");
re = $imp("re");
sys = $imp("sys");
ROOT = os.path.dirname(os.path.dirname(os.path.abspath("/web/planguard.py")));
B = $m.join(os.path, ROOT, "bounce");
act = $imp("act");
propinfo = $imp("propinfo");
setinfo = $imp("setinfo");
PRIVATE = $b.set([]);
$1 = 330; $2 = 12; $3 = 60; $4 = 12; $5 = 6; MAX_WORDS = $1; MIN_WORDS = $2; MAX_BEATS = $3; MAX_CAST = $4; MAX_IN_BEAT = $5;
MAX_ERRORS = 25;
_avatars = $f(() => { let n, out, p, role, spec, $1; out = $D([]);
for ($1 of $it($b.sorted(glob.glob($m.join(os.path, ROOT, "assets", "avatars_classic", "*", "avatar.json"))))) { p = $1; n = os.path.basename(os.path.dirname(p));
if ($in(n, PRIVATE)) { continue;
}
spec = $m.join(os.path, ROOT, "avatars_classic", $add(n, ".json"));
role = ($T(os.path.exists(spec)) ? $m.get(json.load($ck($b.open, null, [spec], [["encoding", "utf8"]])), "role", "") : "");
if ($T($m.startswith(role, "copied from"))) { continue;
}
$s(out, n, re.sub("\\s*\\(tools/.*?\\)", "", role));
}
return out;
 }, []);
AVATARS = _avatars();
SETS = (($x) => { const $r = $D(); let k, v, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); k = $2[0]; v = $2[1]; $r.set(k, v); } return $r; })($m.items(setinfo.SETS));
FACES = $b.sorted((($x) => { const $r = []; let p, $1; for ($1 of $it($x)) { p = $1; $r.push($sl(os.path.basename(p), null, (-4), null)); } return $r; })(glob.glob($m.join(os.path, ROOT, "assets", "generated", "faces", "*.png"))));
POSES = $b.sorted($sub($b.set(act.POSES), $b.set(["tada", "scrub", "headscrub", "wave", "point"])));
SFX = $b.sorted($or((($x) => { const $r = $b.set(); let p, $1; for ($1 of $it($x)) { p = $1; if (!!$T($m.startswith(os.path.basename(p), ["amb_", "step_"]))) continue; $r.add(re.sub("_\\d+$", "", $sl(os.path.basename(p), null, (-4), null))); } return $r; })(glob.glob($m.join(os.path, ROOT, "assets", "sfx", "*.wav"))), $b.set(["whoosh", "pop", "sparkle", "ding", "boing", "thud", "sad", "rise", "fall", "tick"])));
$6 = $sub($b.set(propinfo.PROPS), $b.set(["knife"])); $7 = $sub($b.set(propinfo.HAND), $b.set(["knife"])); PROPS = $6; HAND = $7;
LOOKS = ["day", "night", "dusk"];
CREATURES = ["turkey", "pigeon", "beetle", "ladybug", "firefly", "cootie", "queen", "dog", "gatekeeper"];
LOOPS = ["scrub", "headscrub", "swat", "clap", "draw", "tantrum"];
$8 = ["wide", "medium", "close", "xclose"]; $9 = ["ground", "chest", "high", "top"]; SIZES = $8; HEIGHTS = $9;
ROLE = re.compile("[a-z][a-z0-9_]{0,19}$");
TIME = re.compile("w\\d{1,3}(\\s*[+-]\\s*\\d{1,2}(\\.\\d{1,3})?)?$");
COLOR = re.compile("#[0-9a-fA-F]{6}$");
LABEL = re.compile("[\\w \\-]{1,30}$");
TEXT = re.compile("[\\w .,!?\u00a1\u00bf:;'\\\"%+\\-/]{1,24}$");
{ class $C extends $b.Exception.$c { constructor(...a) { super(...a); } }
Bad = $class($C); }
num = $f((lo, hi) => { let f; f = $f((v, c) => { if (($T($b.isinstance(v, $b.bool)) || !$T($b.isinstance(v, [$b.int, $b.float])) || !$T(math.isfinite(v)))) { throw Bad("must be a number");
}
if (!(($cmp(lo, v) <= 0) && ($cmp(v, hi) <= 0))) { throw Bad($fmt("must be between %g and %g (got %g)", [lo, hi, v], true));
}
return v;
 }, ["v", "c"]);
return f;
 }, ["lo", "hi"]);
integer = $f((lo, hi) => { let n; n = num(lo, hi);
return $f((v, c) => { return $b.int(n(v, c));
 }, ["v", "c"]);
 }, ["lo", "hi"]);
one_of = $f((names, what) => { let f; names = $b.list(names);
f = $f((v, c) => { let shown; if ((!$T($b.isinstance(v, $b.str)) || !$in(v, names))) { shown = (($b.len(names) <= 30) ? $m.join(", ", names) : "the list in your instructions");
throw Bad($fmt("%s %.40r does not exist; use one of: %s", [what, v, shown], true));
}
return v;
 }, ["v", "c"]);
return f;
 }, ["names", "what"]);
pattern = $f((rx, what) => { let f; f = $f((v, c) => { if ((!$T($b.isinstance(v, $b.str)) || !$T(rx.match(v)))) { throw Bad($fmt("is not a valid %s", what, false));
}
return v;
 }, ["v", "c"]);
return f;
 }, ["rx", "what"]);
flag = $f((v, c) => { if (!$T($b.isinstance(v, $b.bool))) { throw Bad("must be true or false");
}
return v;
 }, ["v", "c"]);
time_ = $f((v, c) => { if ($T($b.isinstance(v, $b.str))) { v = $m.strip(v);
if (!$T(TIME.match(v))) { throw Bad("must be \"wN\", \"wN+0.3\" or seconds");
}
if (($b.int($m.group(re.match("w(\\d+)", v), 1)) >= $g(c, "words"))) { throw Bad($fmt("%s is past the last word of this beat (it has w0 to w%d)", [v, ($g(c, "words") - 1)], true));
}
return v;
}
return (num(0, 60))(v, c);
 }, ["v", "c"]);
role = $f((v, c) => { if ((!$T($b.isinstance(v, $b.str)) || !$in(v, $g(c, "cast")))) { throw Bad($fmt("%.30r is not in the cast", [v], true));
}
$m.add($g(c, "used"), v);
return v;
 }, ["v", "c"]);
row = $f((...$a) => { const $k = $kw($a); let [least, checks, $w] = $bind($a, $k, ["least"], 0, true); if (least === undefined) least = null;let f; least = ((least == null) ? $b.len(checks) : least);
f = $f((v, c) => { let $1; if ((!$T($b.isinstance(v, [$b.list, $b.tuple])) || !((least <= ($1 = $b.len(v))) && ($1 <= $b.len(checks))))) { throw Bad($fmt("must be a list of %s values", ((least === $b.len(checks)) ? least : $fmt("%d-%d", [least, $b.len(checks)], true)), false));
}
return (($x) => { const $r = []; let k, x, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); k = $2[0]; x = $2[1]; $r.push(k(x, c)); } return $r; })($b.zip(checks, v));
 }, ["v", "c"]);
return f;
 }, ["least"], true);
many = $f((check, most) => { let f; f = $f((v, c) => { if ((!$T($b.isinstance(v, $b.list)) || ($b.len(v) > most))) { throw Bad($fmt("must be a list of at most %d", most, false));
}
return (($x) => { const $r = []; let x, $1; for ($1 of $it($x)) { x = $1; $r.push(check(x, c)); } return $r; })(v);
 }, ["v", "c"]);
return f;
 }, ["check", "most"]);
either = $f((...$a) => { const $k = $kw($a); let [checks, $w] = $bind($a, $k, [], 0, true);let f; f = $f((v, c) => { let e, k, last, $1; last = null;
for ($1 of $it(checks)) { k = $1; try { return k(v, c);
} catch ($e) { if ($is($e, Bad)) { e = $e; last = e;
} else throw $e; }
}
throw last;
 }, ["v", "c"]);
return f;
 }, [], true);
fields = (($d0) => $f((spec, need = $d0) => { let f; f = $f((v, c) => { let check, e, k, out, $1, $2, $3; if (!$T($b.isinstance(v, $b.dict))) { throw Bad("must be an object");
}
out = $D([]);
for ($1 of $it(need)) { k = $1; if (!$in(k, v)) { throw Bad($fmt("needs %r", k, false));
}
}
for ($2 of $it($m.items(spec))) { $3 = $un($2, 2); k = $3[0]; check = $3[1]; if (($in(k, v) && ($g(v, k) != null))) { try { $s(out, k, check($g(v, k), c));
} catch ($e) { if ($is($e, Bad)) { e = $e; throw Bad($fmt("%s: %s", [k, e], true));
} else throw $e; }
}
}
return out;
 }, ["v", "c"]);
return f;
 }, ["spec", "need"]))([]);
by_role = $f((check) => { let f; f = $f((v, c) => { if (!$T($b.isinstance(v, $b.dict))) { throw Bad("must be an object");
}
return (($x) => { const $r = $D(); let k, x, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); k = $2[0]; x = $2[1]; $r.set(role(k, c), check(x, c)); } return $r; })($m.items(v));
 }, ["v", "c"]);
return f;
 }, ["check"]);
$10 = num((-90), 90); $11 = num((-720), 720); X = $10; YAW = $11;
XY = row(X, X);
FACE = one_of(FACES, "face");
ITEM = one_of($b.sorted(HAND), "hand item");
DUR = num(0.05, 8);
CREATURE = one_of(CREATURES, "creature");
VERBS = $D([["walk", [$D([["to", XY], ["stop", flag]]), ["to"]]], ["run", [$D([["to", XY], ["stop", flag]]), ["to"]]], ["scurry", [$D([["to", XY], ["stop", flag]]), ["to"]]], ["carry", [$D([["to", XY], ["stop", flag]]), ["to"]]], ["fall", [$D([["face", FACE], ["direction", num((-1), 1)]]), []]], ["fall_back", [$D([]), []]], ["drop", [$D([["height", num(1, 20)], ["face", FACE]]), []]], ["slide", [$D([["dist", num(1, 15)], ["dur", DUR]]), []]], ["backwards", [$D([["dist", num(1, 15)], ["dur", DUR]]), []]], ["get_up", [$D([]), []]], ["help_up", [$D([["target", role]]), ["target"]]], ["jump", [$D([["dx", num((-15), 15)], ["dy", num((-15), 15)], ["height", num(0.5, 12)]]), []]], ["hop", [$D([]), []]], ["pose", [$D([["pose", one_of(POSES, "pose")], ["face", FACE], ["keep", flag], ["hold", num(0.2, 20)]]), ["pose"]]], ["look", [$D([["turn", num((-90), 90)], ["nod", num((-45), 45)]]), []]], ["nod", [$D([]), []]], ["shock", [$D([]), []]], ["wave", [$D([["side", one_of(["l", "r"], "side")], ["face", FACE]]), []]], ["point", [$D([["xy", XY], ["face", FACE]]), []]], ["face", [$D([["face", FACE]]), ["face"]]], ["turn", [$D([["yaw", YAW]]), ["yaw"]]], ["hold", [$D([["item", ITEM], ["until", time_], ["arm", one_of(["down"], "arm")], ["face", FACE]]), ["item"]]], ["selfie", [$D([["face", FACE], ["sink", num(0, 1)]]), []]], ["photo", [$D([["target", role], ["face", FACE], ["lift", num(0, 1)]]), []]], ["loop", [$D([["kind", one_of(LOOPS, "loop")], ["until", time_]]), ["kind"]]], ["sit", [$D([["on", pattern(ROLE, "seat")], ["face", FACE], ["until", time_]]), []]], ["stand", [$D([["face", FACE]]), []]], ["lie", [$D([["on", one_of(["bed"], "place")], ["x", X], ["y", X], ["z", num(0, 6)], ["yaw", YAW], ["face", FACE]]), []]], ["sleep", [$D([["on", one_of(["bed"], "place")], ["x", X], ["y", X], ["z", num(0, 6)], ["yaw", YAW]]), []]], ["eat", [$D([["item", ITEM], ["until", time_]]), ["item"]]], ["ride", [$D([["to", XY], ["until", time_]]), ["to"]]], ["give", [$D([["to", role], ["item", ITEM], ["until", time_]]), ["to", "item"]]], ["sink", [$D([["to", num(0, 8)], ["by", num((-3), 3)], ["dur", DUR], ["slam", flag]]), []]], ["pop", [$D([["dur", DUR]]), []]], ["hug", [$D([["to", role], ["until", time_], ["face", FACE]]), ["to"]]], ["high_five", [$D([["to", role], ["face", FACE]]), ["to"]]], ["draw", [$D([["on", role], ["until", time_]]), []]], ["scoop", [$D([["target", role], ["face", FACE]]), ["target"]]], ["bug", [$D([["to", integer(1, 3)], ["dur", DUR]]), ["to"]]], ["cure", [$D([]), []]], ["fly", [$D([["h", num(0.5, 12)], ["dur", DUR]]), []]], ["land", [$D([["dur", DUR]]), []]], ["hide", [$D([]), []]], ["show", [$D([]), []]], ["vanish", [$D([]), []]], ["turkey", [$D([["id", pattern(ROLE, "id")]]), ["id"]]], ["unturkey", [$D([["id", pattern(ROLE, "id")]]), ["id"]]]]);
VERB_CHECKS = (($x) => { const $r = $D(); let need, spec, v, $1, $2, $3; for ($1 of $it($x)) { $2 = $un($1, 2); v = $2[0]; $3 = $un($2[1], 2); spec = $3[0]; need = $3[1]; $r.set(v, fields($D([...$ent(spec), ...[["who", role], ["at", time_]]]), $add(["who"], need))); } return $r; })($m.items(VERBS));
action = $f((v, c) => { let e, on, out, seats; if ((!$T($b.isinstance(v, $b.dict)) || !$in($m.get(v, "do"), VERB_CHECKS))) { throw Bad($fmt("unknown verb %.30r", [($T($b.isinstance(v, $b.dict)) ? $m.get(v, "do") : v)], true));
}
try { out = ($g(VERB_CHECKS, $g(v, "do")))(v, c);
} catch ($e) { if ($is($e, Bad)) { e = $e; throw Bad($fmt("%s: %s", [$g(v, "do"), e], true));
} else throw $e; }
$s(out, "do", $g(v, "do"));
if (($g(out, "do") === "sit")) { on = $m.get(out, "on", "floor");
seats = $add(["floor"], $b.list($m.get(propinfo.SEATS, $g(c, "set"), $D([]))));
if ((!$in(on, seats) && !($in(on, ["swing1", "swing2"]) && $in("swing_set", $g(c, "props"))))) { throw Bad($fmt("sit: no seat %r in %s; use one of: %s (or swing1/swing2 with a swing_set prop)", [on, $g(c, "set"), $m.join(", ", seats)], true));
}
}
if ((($m.get(out, "on") === "bed") && $in($g(out, "do"), ["lie", "sleep"]) && ($g(c, "set") !== "bedroom"))) { throw Bad($fmt("%s: \"on\": \"bed\" only works in the bedroom set", $g(out, "do"), false));
}
if (($in($g(out, "do"), ["turkey", "unturkey"]) && !$in($g(out, "id"), $g(c, "creatures")))) { throw Bad($fmt("%s: add a creature with id %r to this beat's \"turkeys\"", [$g(out, "do"), $g(out, "id")], true));
}
return out;
 }, ["v", "c"]);
PLACED = fields($D([["prop", one_of($b.sorted(PROPS), "prop")], ["name", pattern(LABEL, "name")], ["pos", $ck(row, null, [X, X, num((-10), 40)], [["least", 2]])], ["on", pattern(ROLE, "surface")], ["x", X], ["y", X], ["yaw", YAW], ["scale", num(0.2, 3)], ["show", time_], ["hide", time_], ["path", many($ck(row, null, [time_, X, X, YAW, num((-10), 40), num((-360), 360)], [["least", 4]]), 8)]]), ["prop"]);
prop = $f((v, c) => { let out, tops, $1; out = PLACED(v, c);
if ($in("on", out)) { tops = $m.get(propinfo.SURFACES, $g(c, "set"), $D([]));
if (!$in($g(out, "on"), tops)) { throw Bad($fmt("no surface %r in %s (%s); use \"pos\"", [$g(out, "on"), $g(c, "set"), ($T($1 = $m.join(", ", tops)) ? $1 : "it has none")], true));
}
} else { if (!$in("pos", out)) { throw Bad("needs \"pos\" [x, y, z] or \"on\"");
}
}
return out;
 }, ["v", "c"]);
CREATURE_ENTRY = fields($D([["id", pattern(ROLE, "id")], ["style", CREATURE], ["at", either(role, row(X, X, YAW))], ["show", time_], ["hide", time_], ["walk", many(row(time_, X, X), 6)], ["speed", num(0.5, 20)], ["pecks", many(time_, 6)], ["scale", num(0.2, 4.5)], ["z", num((-15), 15)], ["hover", num(0, 2)], ["trail", role], ["z_keys", many(row(time_, num((-20), 20)), 6)], ["scale_keys", many(row(time_, num(0.1, 5)), 6)]]), ["id"]);
FOLLOW = fields($D([["leader", role], ["n", integer(1, 24)], ["cols", integer(1, 8)], ["gap", num(1.8, 6)], ["row", num(1.8, 6)], ["back", num(2, 15)], ["gait", one_of(["walk", "run"], "gait")], ["appear", time_], ["leave", time_]]), ["leader"]);
SIGN = fields($D([["text", pattern(TEXT, "short text (24 characters at most)")], ["over", role], ["pos", row(X, X, num(0, 30))], ["z", num(1, 20)], ["show", time_], ["hide", time_], ["color", pattern(COLOR, "color like #facc15")], ["size", num(0.2, 2)], ["drop", num(1, 15)], ["sfx", one_of(SFX, "sound")]]), ["text"]);
SPOT = fields($D([["x", X], ["y", X], ["yaw", YAW]]), ["x", "y"]);
subject = $f((v, c) => { if (($T($b.isinstance(v, $b.str)) && $T($m.startswith(v, "prop:")))) { if (!$in($m.lower($sl(v, 5, null, null)), $g(c, "props"))) { throw Bad($fmt("%.40r is not a prop of this beat", v, false));
}
return v;
}
return role(v, c);
 }, ["v", "c"]);
SHOT = fields($D([["at", time_], ["on", either(SPOT, many(subject, 4), subject)], ["size", one_of(SIZES, "size")], ["height", one_of(HEIGHTS, "height")], ["az", num((-180), 180)], ["world_az", flag], ["follow", flag], ["move", one_of(["push", "pull", "orbit", "hold"], "move")], ["amount", num(0, 0.8)], ["kick", time_], ["punch", time_], ["shake", row(time_, time_)]]), ["on"]);
shot = $f((v, c) => { return SHOT(($T($b.isinstance(v, $b.dict)) ? $D([...$ent(v), ...[["on", $m.get(v, "on", $sl($b.sorted($g(c, "used")), null, 4, null))]]]) : v), c);
 }, ["v", "c"]);
not_shown = $f((v, c) => { if ((!$T($b.isinstance(v, $b.dict)) || ($b.len(v) > 8))) { throw Bad("must be {\"word\": \"why\"}");
}
return (($x) => { const $r = $D(); let k, x, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); k = $2[0]; x = $2[1]; $r.set($sl($b.str(k), null, 30, null), $sl($b.str(x), null, 120, null)); } return $r; })($m.items(v));
 }, ["v", "c"]);
BEAT = [["place", by_role($ck(row, null, [X, X, YAW, num(0, 8)], [["least", 2]]))], ["props", many(prop, 10)], ["turkeys", many(CREATURE_ENTRY, 6)], ["do", many(action, 24)], ["bugs", by_role(num(0, 3))], ["flying", by_role(num(0, 12))], ["followers", many(FOLLOW, 1)], ["signs", many(SIGN, 3)], ["life", row(integer(0, 6), integer(0, 4))], ["bus", time_], ["look", one_of(LOOKS, "look")], ["sfx", many($ck(row, null, [one_of(SFX, "sound"), time_, num(0, 1.2), DUR], [["least", 3]]), 8)], ["contacts", many(row(role, role, time_, either(one_of(["end"], "time"), time_)), 6)], ["shots", many(shot, 8)], ["not_shown", not_shown]];
words = $f((text) => { return (($x) => { const $r = []; let w, $1; for ($1 of $it($x)) { w = $1; if (!$T($m.strip(w))) continue; $r.push(w); } return $r; })($m.split(text));
 }, ["text"]);
clean_script = $f((text) => { let n; if (!$T($b.isinstance(text, $b.str))) { throw Bad("Falta el guion.");
}
text = $m.strip(re.sub("\\s+", " ", re.sub("[^\\w\\s.,!?\u00a1\u00bf:;'\\\"()%\u2026\\-]", " ", text)));
n = $b.len(words(text));
if (($cmp(n, MIN_WORDS) < 0)) { throw Bad($fmt("El guion es muy corto: escribe al menos %d palabras.", MIN_WORDS, false));
}
if ((($cmp(n, MAX_WORDS) > 0) || ($b.len(text) > $mul(MAX_WORDS, 12)))) { throw Bad($fmt("El guion es muy largo: %d palabras. El m\u00e1ximo es %d.", [n, MAX_WORDS], true));
}
if (!$T($b.any((($x) => { const $r = []; let w, $1; for ($1 of $it($x)) { w = $1; $r.push(re.search("\\w", w)); } return $r; })(words(text))))) { throw Bad("El guion no tiene palabras.");
}
return text;
 }, ["text"]);
clean_plan = (($d0) => $f((data, script, skins = $d0) => { let a, b, beats, cast, check, crit, ctx, e, errors, got, i, item, k, key, missing, most, new$, out, props, r, said, text, want, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15; errors = [];
if ((!$T($b.isinstance(data, $b.dict)) || !$T($b.isinstance($m.get(data, "beats"), $b.list)) || !$T($b.isinstance($m.get(data, "cast"), $b.dict)))) { return [null, ["the plan must be {\"cast\": {...}, \"beats\": [...]}"]];
}
cast = $D([]);
for ($1 of $it($m.items($g(data, "cast")))) { $2 = $un($1, 2); r = $2[0]; a = $2[1]; if (!$T(ROLE.match($b.str(r)))) { $m.append(errors, $fmt("cast: role %.30r must be lowercase letters without accents", [r], true));
} else { if ((!$T($b.isinstance(a, $b.str)) || (!$in(a, AVATARS) && !$in(a, skins)))) { $m.append(errors, $fmt("cast: character %.30r does not exist", [a], true));
} else { $s(cast, r, a);
}
}
}
if (($b.len(cast) > MAX_CAST)) { $m.append(errors, $fmt("cast: at most %d characters", MAX_CAST, false));
}
beats = $g(data, "beats");
if (!((1 <= ($3 = $b.len(beats))) && ($3 <= MAX_BEATS))) { return [null, $add(errors, [$fmt("the plan needs 1 to %d beats, it has %d", [MAX_BEATS, $b.len(beats)], true)])];
}
$4 = []; $5 = []; said = $4; out = $5;
for ($6 of $it($b.enumerate(beats))) { $7 = $un($6, 2); i = $7[0]; b = $7[1]; if ((!$T($b.isinstance(b, $b.dict)) || !$T($b.isinstance($m.get(b, "text"), $b.str)) || !$T(words($g(b, "text"))))) { $m.append(errors, $fmt("beat %d: needs its \"text\"", i, false));
continue;
}
text = $m.join(" ", words($g(b, "text")));
said = $iadd(said, words(text));
new$ = $D([["text", text], ["set", $m.get(b, "set", "baseplate")]]);
if (!$in($g(new$, "set"), SETS)) { $m.append(errors, $fmt("beat %d: set %.30r does not exist", [i, $g(new$, "set")], true));
continue;
}
props = ($T($b.isinstance($m.get(b, "props"), $b.list)) ? (($x) => { const $r = []; let p, $1; for ($1 of $it($x)) { p = $1; if (!$T($b.isinstance(p, $b.dict))) continue; $r.push(p); } return $r; })(($T($8 = $m.get(b, "props")) ? $8 : [])) : []);
crit = ($T($b.isinstance($m.get(b, "turkeys"), $b.list)) ? (($x) => { const $r = []; let t, $1; for ($1 of $it($x)) { t = $1; if (!$T($b.isinstance(t, $b.dict))) continue; $r.push(t); } return $r; })(($T($9 = $m.get(b, "turkeys")) ? $9 : [])) : []);
ctx = $D([["cast", cast], ["set", $g(new$, "set")], ["words", $b.len(words(text))], ["used", $b.set()], ["props", (($x) => { const $r = $b.set(); let k, p, $1, $2; for ($1 of $it($x)) { p = $1;for ($2 of $it(["name", "prop"])) { k = $2; if (!$T($m.get(p, k))) continue; $r.add($m.lower($b.str($m.get(p, k)))); } } return $r; })(props)], ["creatures", (($x) => { const $r = $b.set(); let t, $1; for ($1 of $it($x)) { t = $1; $r.add($b.str($m.get(t, "id"))); } return $r; })(crit)]]);
for ($10 of $it(BEAT)) { $11 = $un($10, 2); key = $11[0]; check = $11[1]; if (($m.get(b, key) == null)) { continue;
}
if (($T($b.isinstance($g(b, key), $b.list)) && $in(key, ["props", "turkeys", "do", "signs", "shots"]))) { got = [];
for ($12 of $it($b.enumerate($g(b, key)))) { $13 = $un($12, 2); k = $13[0]; item = $13[1]; try { got = $iadd(got, check([item], ctx));
} catch ($e) { if ($is($e, Bad)) { e = $e; $m.append(errors, $fmt("beat %d: %s[%d]: %s", [i, key, k, e], true));
} else throw $e; }
}
try { check([], ctx);
$s(new$, key, got);
if (($b.len($g(b, key)) > 24)) { throw Bad("too many");
}
} catch ($e) { if ($is($e, Bad)) { e = $e; $m.append(errors, $fmt("beat %d: %s: %s", [i, key, e], true));
} else throw $e; }
continue;
}
try { $s(new$, key, check($g(b, key), ctx));
} catch ($e) { if ($is($e, Bad)) { e = $e; $m.append(errors, $fmt("beat %d: %s: %s", [i, key, e], true));
} else throw $e; }
}
for ($14 of $it([["props", 10], ["turkeys", 6], ["do", 24], ["signs", 3], ["shots", 8]])) { $15 = $un($14, 2); key = $15[0]; most = $15[1]; if (($b.len($m.get(new$, key, [])) > most)) { $m.append(errors, $fmt("beat %d: %s: at most %d", [i, key, most], true));
}
}
if (($b.len($g(ctx, "used")) > MAX_IN_BEAT)) { $m.append(errors, $fmt("beat %d: at most %d characters at once (extras come from \"life\")", [i, MAX_IN_BEAT], true));
}
if ((!$T($g(ctx, "used")) && !$T(crit))) { $m.append(errors, $fmt("beat %d: nobody is in it; add someone to \"place\"", i, false));
}
missing = $sub($g(ctx, "used"), $b.set($m.get(new$, "place", $D([]))));
if ($T(missing)) { $m.append(errors, $fmt("beat %d: add %s to \"place\"", [i, $m.join(", ", $b.sorted(missing))], true));
}
$m.append(out, new$);
}
want = words(script);
if (!$eq(said, want)) { k = $b.next((($x) => { const $r = []; let a, j, w, $1, $2, $3; for ($1 of $it($x)) { $2 = $un($1, 2); j = $2[0]; $3 = $un($2[1], 2); a = $3[0]; w = $3[1]; if (!!$eq(a, w)) continue; $r.push(j); } return $r; })($b.enumerate($b.zip(said, want))), $b.min($b.len(said), $b.len(want)));
$m.append(errors, $fmt("the beats' texts joined together must be the script, word for word. They differ near: script %r, beats %r", [$m.join(" ", $sl(want, $b.max(0, (k - 2)), (k + 4), null)), $m.join(" ", $sl(said, $b.max(0, (k - 2)), (k + 4), null))], true));
}
if ($T(errors)) { return [null, $sl(errors, null, MAX_ERRORS, null)];
}
return [$D([["cast", cast], ["beats", out]]), []];
 }, ["data", "script", "skins"]))([]);
_box = $f((b) => { return $fmt("x %g..%g, y %g..%g", [$g(b, 0), $g(b, 2), $g(b, 1), $g(b, 3)], true);
 }, ["b"]);
catalog = $f(() => { let L, es, extra, n, s, size, vocab, $1, $2; L = ["## Characters (avatar: who)"];
L = $iadd(L, (($x) => { const $r = []; let n, r, $1, $2, $3; for ($1 of $it($x)) { $2 = $un($1, 2); n = $2[0]; r = $2[1]; $r.push($fmt("- %s: %s", [n, ($T($3 = r) ? $3 : "townsperson")], true)); } return $r; })($m.items(AVATARS)));
L = $iadd(L, ["", "## Sets (name: use | keep the actors inside)"]);
for ($1 of $it($b.sorted($m.items(SETS)))) { $2 = $un($1, 2); n = $2[0]; s = $2[1]; extra = [];
if ($in(n, propinfo.SEATS)) { $m.append(extra, $add("seats: ", $m.join(", ", (($x) => { const $r = []; let k, v, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); k = $2[0]; v = $2[1]; $r.push($fmt("%s at (%g, %g)", [k, $g(v, 0), $g(v, 1)], true)); } return $r; })($m.items($g(propinfo.SEATS, n))))));
}
if ($in(n, propinfo.SURFACES)) { $m.append(extra, $add("surfaces: ", $m.join(", ", (($x) => { const $r = []; let k, v, $1, $2; for ($1 of $it($x)) { $2 = $un($1, 2); k = $2[0]; v = $2[1]; $r.push($fmt("%s (%s)", [k, _box($sl(v, null, 4, null))], true)); } return $r; })($m.items($g(propinfo.SURFACES, n))))));
}
if (!$T($m.get(s, "lanes"))) { $m.append(extra, "no extras: use \"life\": [0, 0]");
}
$m.append(L, $fmt("- %s: %s | %s%s", [n, $m.get(s, "use", ""), _box($g(s, "stage")), $m.join("", (($x) => { const $r = []; let e, $1; for ($1 of $it($x)) { e = $1; $r.push($add(" | ", e)); } return $r; })(extra))], true));
}
size = $f((n) => { return $m.join("x", (($x) => { const $r = []; let v, $1; for ($1 of $it($x)) { v = $1; $r.push($fmt("%g", v, false)); } return $r; })($g($g(propinfo.PROPS, n), "size")));
 }, ["n"]);
L = $iadd(L, ["", "## Hand items (hold, eat, give)", $m.join(", ", $b.sorted(HAND)), "", "## Props to place (name width x depth x height)", $m.join(", ", (($x) => { const $r = []; let n, $1; for ($1 of $it($x)) { n = $1; $r.push($fmt("%s %s", [n, size(n)], true)); } return $r; })($b.sorted(PROPS))), "", "## Faces", $m.join(", ", FACES), "", "## Poses", $m.join(", ", POSES), "", "## Loop kinds", $m.join(", ", LOOPS), "", "## Creatures (style)", $m.join(", ", CREATURES), "", "## Sounds", $m.join(", ", SFX), "", "## Looks", $m.join(", ", LOOKS)]);
vocab = $g(json.load($ck($b.open, null, [$m.join(os.path, B, "core", "picture_words.json")], [["encoding", "utf8"]])), "entries");
es = (($x) => { const $r = []; let e, $1; for ($1 of $it($x)) { e = $1; if (!$T($and($b.set($g(e, "words")), $b.set(["papa", "sopa", "alarma", "perro", "torta", "pizza", "bus", "soda", "park"])))) continue; $r.push(e); } return $r; })(vocab);
L = $iadd(L, ["", "## Words the checker looks for"]);
L = $iadd(L, (($x) => { const $r = []; let e, $1; for ($1 of $it($x)) { e = $1; $r.push($fmt("- %s -> needs %s", [$m.join("/", $g(e, "words")), $m.join(" or ", $g(e, "need"))], true)); } return $r; })(es));
return $m.join("\n", L);
 }, []);
});
