/** Which sets this module has. What the rest of the code needs to know about them is in scripts/looks. */

export const MODULE_ID = "sogrom-dnd-dice-other-worlds";

/** The sets, by the series they're from. Each is a folder under `assets/dice`. */
export const GROUPS = {
  Ravenloft: ["mists", "carnival", "darkpowers"],
  CurseOfStrahd: ["castleravenloft", "wizardofwines", "bonegrinder"],
  MythicOdysseysOfTheros: ["nyx", "akros", "returned"],
  WildBeyondTheWitchlight: ["witchlight", "prismeer", "jabberwock"],
  VecnaEveOfRuin: ["eyeandhand", "sevenparts", "kas"],
  AstralAdventurersGuide: ["astralsea"],
  InfiniteStaircase: ["staircase"],
  RadiantCitadel: ["radiantcitadel"]
};
