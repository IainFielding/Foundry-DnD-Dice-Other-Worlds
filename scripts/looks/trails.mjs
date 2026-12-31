/**
 * The sets that leave something, by set, and what. Sizes and distances are measured against the size of the die.
 *
 * - `kind`     "powder" is soft and grainy, "ember" burns out, "slime" is wet, "ring" spreads out, and "icon" is one of `icons`
 * - `colours`  each mark is somewhere between the two
 * - `size`     how wide each mark is, and `every`, how far apart they are
 * - `life`     how many seconds each lasts
 * - `strong`   how solid it is, up to 1
 * - `spread`   how far to the side it can land
 * - `walk`     that they're footprints: left, then right, facing the way it's going
 * - `grow`     how much bigger it gets
 * - `glow`     how much of its light spills out
 * - `dull`     that slime has no spots of wet shine on it
 * - `kinds`    what's different for each of the set's kinds, by number, such as { 1: { colours: [...] } }, or null for none
 * - `also`     something else now and then, with how often
 * - `off`      that it only leaves one if a player turns it on
 */
export const TRAILS = {
  wizardofwines: { kind: "slime", colours: ["6c0c34", "b02858"], size: 1.0, every: 0.32, life: 5, strong: 0.85, spread: 0.2 },
  nyx: { kind: "icon", icons: ["polar-star"], colours: ["b0a0ff", "ffffff"], size: 0.3, every: 0.4, life: 6, strong: 0.95, spread: 0.5, glow: 0.5 },
  mists: { kind: "powder", colours: ["98a8b0", "dce4e8"], size: 1.9, every: 0.45, life: 5, strong: 0.5, spread: 0.3, grow: 0.7 }
};
