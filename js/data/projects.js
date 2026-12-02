/* =====================================================================
   PROJECTS — edit your content here.
   Every project card and case study is generated from this list.
   - id:      used for the #link (e.g. #rat-rush) AND as the image folder
              name: assets/images/projects/<id>/
   - cover / gallery: file names inside that folder
   - status:  shown as a badge on the card (live:true makes it dark)
   - filter:  any of "unity", "mobile", "pc", "ios" (matches the filter buttons)
   - video:   a YouTube embed URL (https://www.youtube.com/embed/ID) or ""
   - todo:    notes shown as a dashed box until you replace them (delete when done)
   - points:  may contain simple HTML such as <b>…</b>
   ===================================================================== */
export const PROJECTS = [
{
  id:"rat-rush", feature:true, title:"Rat Rush", filter:["unity","mobile"],
  hook:"A cozy-chaotic snack run through a ruined city, where every trip outside could be your last.",
  role:"Sole Game Programmer", context:"Command Studio · 2026", platform:"iOS (App Store)", team:"Programmer + 3 artists",
  status:"On the App Store", live:true,
  tags:["Unity","C#","NavMesh AI","3C","Procedural animation"],
  cover:"cover.webp",
  overview:"You play as Timo Tie, a tiny rat on snack runs through a ruined city. Dash through gaps, sneak past hordes, and race home before getting swarmed. Inspired by Pizza Possum and Varmintz, the design goal was making every run feel dangerous but fair.",
  points:[
    "<b>Movement built for precision.</b> Timo runs on Unity's CharacterController instead of a Rigidbody, giving frame-perfect control over how he responds without fighting the physics simulation.",
    "<b>Two enemies, two personalities.</b> The Lurker patrols lazily until it smells the food Timo is carrying; the Aggressor chases on sight and escalates if you steal its food. Both share one NavMesh backbone but diverge in trigger conditions, chase parameters, and escalation logic.",
    "<b>Designer-tunable AI.</b> Patrol radius, detection range, and chase speed are exposed as data so the team could rebalance without code changes.",
    "<b>Tuned through playtests</b> with 20+ external players, shipping fixes after every session."
  ],
  gallery:["screen-1.webp","screen-2.webp","screen-3.webp","screen-5.webp","screen-6.webp","screen-7.webp"],
  video:"", todo:"Add a 30–60s gameplay video (YouTube unlisted) showing the Lurker vs Aggressor chase.",
  links:[{label:"Play on the App Store ↗", url:"https://apps.apple.com/id/app/rat-rush/id6759345604"}]
},
{
  id:"wayang-warrior", feature:true, title:"Wayang Warrior", filter:["unity","mobile"],
  hook:"A 2D archery action game in the style of Balinese shadow puppetry. Built solo, end to end.",
  role:"Solo Developer & Artist", context:"Apple Developer Academy · 2024", platform:"iOS (App Store)", team:"Solo",
  status:"On the App Store", live:true,
  tags:["Unity 2D","C#","Game design","Art direction"],
  cover:"screen-4.webp",
  overview:"A shadow-puppet master's soul is trapped in the Shadow Realm as Arjuna, the legendary archer, and must fight through waves of evil spirits to return to the human world. I built every part of it: code, levels, characters, and story.",
  points:[
    "<b>Core systems:</b> archery mechanics, collectibles, a replayable endless mode, and an onboarding tutorial, all in Unity 2D.",
    "<b>Design:</b> enemy behaviour, level layouts, and overall game flow, refined through iterative testing of controls, balance, and animation.",
    "<b>Narrative &amp; art:</b> a multi-arc story inspired by Balinese mythology and a simplified-Balinese art style covering characters, backgrounds, lighting, and color.",
    "<b>Production:</b> ran the project on a milestone-driven timeline with detailed backlogs."
  ],
  gallery:["cover.webp","screen-1.webp","screen-2.webp","screen-3.webp","screen-5.webp","screen-6.webp"],
  video:"", todo:"",
  links:[{label:"Play on the App Store ↗", url:"https://apps.apple.com/id/app/wayang-warrior/id6738411323"}]
},
{
  id:"budhi-futura", nda:true, title:"Mobile Games @ PT Budhi Futura Incresca", filter:["unity","mobile"],
  hook:"Two Unity mobile games for Android, built from scratch as the sole programmer.",
  role:"Game Developer (Sole Programmer)", context:"PT Budhi Futura Incresca · 2026", platform:"Android", team:"1 designer, 2 artists, 1 dev",
  status:"Unreleased · Under NDA",
  tags:["Unity","C#","UI programming","Save system","API integration"],
  cover:"",
  overview:"I owned the full codebase for two mobile games built from the ground up, working alongside a game designer and two artists, and hit every development milestone on schedule.",
  points:[
    "<b>Responsive UI</b> that adapts across many Android screen sizes and aspect ratios. The trickiest technical problem on the project.",
    "<b>Data-driven level system</b> that scales to any number of levels defined by game design, without code changes.",
    "<b>Save system and API integration</b> for persistent player progress.",
    "<b>Game design input</b> beyond the programming role."
  ],
  gallery:[], video:"",
  todo:"If allowed by your contract: add short GIFs of the UI adapting to different screens, or a diagram of the level system. If not, keep this text-only case study. Do not upload company code or assets.",
  links:[]
},
{
  id:"arsanesia", nda:true, title:"PC Title @ Arsanesia", filter:["unity","pc"],
  hook:"UI, gameplay, and settings work on a long-running Unity PC production, plus 2 new prototypes.",
  role:"Programmer Intern (Remote)", context:"Arsanesia · 2026", platform:"PC", team:"Production team",
  status:"Under NDA",
  tags:["Unity","C#","VContainer","UI programming","Analytics"],
  cover:"",
  overview:"I joined a project that had been in production for a long time and contributed mostly UI features within an established VContainer-based architecture.",
  points:[
    "<b>UI features</b> for a live PC project, following the existing architecture and conventions.",
    "<b>Gameplay, analytics events, and display settings</b> such as VSync and window resolution.",
    "<b>Co-developed 2 new game prototypes</b> from concept to playable build.",
    "<b>Deepened my architecture skills,</b> especially dependency injection with VContainer at production scale."
  ],
  gallery:[], video:"",
  todo:"TODO: add what the prototypes were about (genre / core mechanic) and any visuals you're allowed to show.",
  links:[]
},
{
  id:"little-persimmon", title:"Little Persimmon", filter:["unity","mobile"],
  hook:"A puzzle-platformer about a magical cat who can separate his spirit from his body.",
  role:"Game Programmer & Level Designer", context:"Apple Developer Institute · 2025", platform:"iOS (TestFlight)", team:"Team project",
  status:"TestFlight",
  tags:["Unity 2D","C#","FSM","DI + ScriptableObjects","Event-driven"],
  cover:"cover.webp",
  overview:"Persimmon escapes the witch-hunt of his owner and journeys through a hostile fantasy world. With nine lives and the power to separate spirit from body, he uses both forms to overcome obstacles and uncover hidden paths.",
  points:[
    "<b>All gameplay systems in Unity (C#):</b> movement, interaction, collision, and full character state control through a Finite State Machine.",
    "<b>Spirit mechanic</b> with gravity-independent movement and seamless control-switching between cat and spirit via an event-driven architecture.",
    "<b>Modular architecture</b> with Dependency Injection and ScriptableObjects for faster iteration and easier debugging.",
    "<b>Level flow design</b> structured around the dual-form mechanic and the pacing of exploration."
  ],
  gallery:["screen-1.webp","screen-3.webp","screen-4.webp","screen-5.webp","screen-6.webp","screen-7.webp"],
  video:"", todo:"",
  links:[{label:"Try on TestFlight ↗", url:"https://testflight.apple.com/join/uE29zxHw"}]
},
{
  id:"memento", title:"Memento", filter:["unity","mobile"],
  hook:"A puzzle-adventure about understanding a grandfather without sharing a language.",
  role:"Game Programmer & Composer", context:"Apple Developer Institute · 2025", platform:"iOS (TestFlight)", team:"Team project",
  status:"TestFlight",
  tags:["Unity 3D","C#","Inventory","Puzzle logic","Music"],
  cover:"cover.webp",
  overview:"Lucia tries to comfort her grandfather Matteo despite their language barrier. By reading his body language and exploring the house and the city, she finds what he needs, and each solved puzzle unlocks a memory of his late wife.",
  points:[
    "<b>Inventory system</b> to collect, store, and deliver items tied to Matteo's requests, with puzzle-checker logic that validates the player's item or action.",
    "<b>Modular spawn system</b> handling transitions between home, city, and memory scenes: entry points, respawn logic, and smooth flow into narrative events.",
    "<b>Cutscene trigger system</b> connecting puzzle completion to memory cutscenes.",
    "<b>Composed background music</b> built on leitmotifs to carry the emotional tone."
  ],
  gallery:["screen-1.webp","screen-2.webp","screen-3.webp","screen-5.webp","screen-6.webp","screen-7.webp"],
  video:"", todo:"",
  links:[{label:"Try on TestFlight ↗", url:"https://testflight.apple.com/join/Jmtzvyah"}]
},
{
  id:"astrodam", title:"Astrodam", filter:["ios","mobile"],
  hook:"A space puzzle game that turns the iPhone itself into the controller.",
  role:"Game Programmer", context:"Apple Developer Academy · 2024", platform:"iOS", team:"Team project",
  status:"Prototype",
  tags:["Swift","CoreMotion","Sensors","Puzzle design"],
  cover:"cover.webp",
  overview:"Astronaut Adam's rocket is critically damaged. To survive, he navigates the ship's chambers and solves puzzles driven by the phone's real sensors.",
  points:[
    "<b>Gyroscope movement:</b> fluid character control through maze-like corridors, responding to the player's tilt in real time.",
    "<b>Microphone and screen brightness</b> used as puzzle inputs, getting players to interact with their physical environment.",
    "<b>Gameplay systems and controls</b> that turn the design vision into a smooth, playable experience."
  ],
  gallery:["screen-1.webp","screen-2.webp","screen-3.webp","screen-4.webp","screen-5.webp"],
  video:"", todo:"", links:[]
},
{
  id:"doodles-invasion", title:"Doodles Invasion", filter:["ios","mobile"],
  hook:"A hyper-casual AR game: swipe to erase hand-drawn doodles that came to life.",
  role:"Game Programmer", context:"Apple Developer Academy · 2024", platform:"iOS (AR)", team:"Team project",
  status:"Prototype",
  tags:["SwiftUI","ARKit","Input handling","Enemy logic"],
  cover:"screen-3.webp", tall:true,
  overview:"A young artist's doodles turn hostile. Players defend their studio by tapping and swiping in the right direction to erase waves of doodles placed in augmented reality.",
  points:[
    "<b>Enemy logic, input response, and AR placement</b> so every tap and swipe feels readable inside an AR space.",
    "<b>Refined after testing:</b> reworked the control scheme, added a tutorial, improved frame stability, and introduced mirrored-attack patterns."
  ],
  gallery:["screen-1.webp","screen-2.webp","screen-3.webp","screen-4.webp","screen-5.webp","screen-6.webp"],
  video:"", todo:"", links:[]
}
];
