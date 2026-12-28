/** What moves on the sets for Ravenloft, Theros, the Feywild and beyond, by set. index.mjs says how they're written. */
export const WORLDS = {
  /* ---- Ravenloft: The Horrors Within ---- */
  mists: /* glsl */`
    // The Mists of Ravenloft, closing round bare trees
    vec2 p = spot + (side.xy * 90.0);
    float far = dndCloud(vec3((p + vec2(time * 3.0, 0.0)) / vec2(38.0, 15.0), time * 0.08)).x;
    float near = dndCloud(vec3((p + vec2(time * 7.0, 8.0)) / vec2(30.0, 11.0), (time * 0.12) + 5.0)).x;
    paint = mix(#1c2228, #7c8890, smoothstep(0.25, 0.75, far));
    // Trunks, leaning, that fork as they go up
    float trees = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i), size = 20.0 + (n * 12.0), x = (p.x + (time * n * 0.8) + (n * 7.0)) / size;
      vec3 own = dndHash(vec3(floor(x), n, 8.0));
      float at = ((fract(x) - 0.5) * size) + ((own.x - 0.5) * 7.0) + (spot.y * (own.y - 0.5) * 0.35);
      at += (dndNoise(vec3(spot.y / 7.0, floor(x), n)).x - 0.5) * 5.0;
      float up = clamp((spot.y + 40.0) / 80.0, 0.0, 1.0);
      float fork = abs(at) - (max(spot.y - ((own.z - 0.5) * 24.0), 0.0) * 0.42);
      trees = max(trees, dndLine(fork, mix(2.4, 0.35, up) * (0.7 + (n * 0.4))) * mix(0.6, 0.95, n));
    }
    paint = mix(paint, #0a0c10, trees);
    paint = mix(paint, #c8d2d4, smoothstep(0.42, 0.80, near) * 0.85);
    shine = #98a8b0 * smoothstep(0.6, 0.9, near) * 0.06;`,
  carnival: /* glsl */`
    // The Carnival's big top, going round, with its lamps chasing each other
    float r = length(q), a = (atan(q.y, q.x) / 6.2832) + (time * 0.02) + 0.5;
    float swirl = a + (r * 0.05 * sin((time * 0.4) + (side.x * 6.0)));
    float stripe = fract(swirl * 9.0), cloth = smoothstep(0.0, 0.04, stripe) * smoothstep(0.54, 0.50, stripe);
    paint = mix(#d8c498, #7c1420, cloth) * mix(1.05, 0.55, smoothstep(0.7, 2.0, r));
    float worn = dndCloud(vec3(spot / 9.0, side.y * 9.0)).x;
    paint *= mix(0.65, 1.1, worn);
    float bulb = (atan(q.y, q.x) / 6.2832) * 24.0, lamp = floor(bulb);
    float round_ = length(vec2((fract(bulb) - 0.5) * 6.2832 * r * 30.0 / 24.0, (r - 1.02) * 30.0));
    float on = step(mod(lamp + floor(time * 3.0), 3.0), 0.5);
    float light = smoothstep(2.0, 1.3, round_);
    paint = mix(paint, mix(#6c4418, #fff0a0, on), light);
    paint = mix(paint, #ffb040, exp(-round_ / 3.5) * on * 0.5 * (1.0 - light));
    shine = #ffb038 * on * ((light * 0.7) + (exp(-round_ / 3.5) * 0.3));`,
  darkpowers: /* glsl */`
    // One of the Dark Powers in its amber, reaching out from deep inside
    vec3 flow = dndCloud((dndDeep(18.0) / 32.0) + (vec3(0.2, 0.3, 0.2) * time * 0.06));
    paint = mix(#5c1c02, #f08c14, smoothstep(0.15, 0.85, flow.x));
    paint = mix(paint, #ffd068, dndCore(62.0) * 0.45);
    float turn = (time * 0.14) + side.x, go = floor(turn), since = fract(turn);
    vec3 own = dndHash(vec3(go, side.yz * 20.0));
    float near = smoothstep(0.05, 0.45, since) * (1.0 - smoothstep(0.75, 0.98, since));
    vec2 at = dndTurn(spot - ((own.xy - 0.5) * 30.0) , (own.z - 0.5) * 2.0) / mix(18.0, 36.0, near);
    dndUnit = mix(9.0, 36.0, near);         // Out of focus until it's close
    float hand = dndIcon(@shadow-grasp, at) * near;
    float shade = smoothstep(0.42, 0.75, dndCloud((dndDeep(40.0) / 26.0) - (vec3(0.3, -0.2, 0.3) * time * 0.12)).y);
    paint = mix(paint, #240602, max(hand * 0.9, shade * 0.65));
    vec3 which;
    float fleck = 1.0 - smoothstep(0.04, 0.11, dndSpeck((dndDeep(7.0) + (vec3(0.1, 0.4, 0.2) * time)) / 12.0, which));
    paint = mix(paint, #ffe8a0, fleck * step(0.4, which.x));
    shine = #ff8c18 * (((1.0 - max(hand, shade)) * flow.x * 0.16) + (fleck * 0.2));`,

  /* ---- Curse of Strahd ---- */
  castleravenloft: /* glsl */`
    // Castle Ravenloft, on its spire of rock, as the lightning comes
    float y = q.y * 30.0, x = spot.x + (side.x * 90.0);
    float beat = (time * 0.23) + side.y, go = floor(beat), since = fract(beat);
    vec3 own = dndHash(vec3(go, side.z * 20.0, 5.0));
    float flash = (exp(-since * 16.0) + (0.8 * step(0.13, since) * exp(-(since - 0.13) * 18.0))) * step(0.15, own.z);
    vec3 storm = dndCloud(vec3((spot.x + (time * 4.0)) / 27.0, spot.y / 14.0, (time * 0.12) + (side.x * 9.0)));
    paint = mix(#303c6c, #8c9cd4, smoothstep(0.25, 0.80, storm.x));
    paint = mix(paint, #b8c4f0, flash * (0.25 + (0.65 * storm.y)));
    float strike = (own.x - 0.5) * dndReach * 1.7, jag = (dndNoise(vec3(y / 6.0, go, 2.0)).x - 0.5) * 13.0 + ((dndNoise(vec3(y / 1.9, go, 7.0)).x - 0.5) * 4.0);
    float bolt = dndLine(spot.x - strike - jag, 0.65) * step(-12.0, y) * flash, halo = exp(-abs(spot.x - strike - jag) / 3.5) * flash * step(-12.0, y);
    paint = mix(paint, #e0e8ff, clamp((halo * 0.7) + (bolt * 2.0), 0.0, 1.0));
    float lamps = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i), size = 17.0 - (n * 4.0), at = (x + (n * 7.0)) / size, cell = floor(at);
      vec3 tower = dndHash(vec3(cell, n, 31.0));
      float in_ = abs(fract(at) - 0.5) * size, wide = size * mix(0.17, 0.30, tower.x), top = mix(9.0, -13.0, n) + (tower.y * 15.0);
      // A shaft, the wider room at its top, and a steep roof
      float shaft = dndLine(in_, wide) * step(y, top), room = dndLine(in_, wide + 1.1) * step(y, top) * step(top - 4.0, y);
      float roof = smoothstep(0.3, -0.3, y - top - ((1.0 - (in_ / (wide + 1.8))) * 13.0)) * step(top, y) * step(in_, wide + 1.8);
      float wall = step(y, mix(-9.0, -17.0, n) + (step(0.5, fract(x / 3.2)) * 1.6));
      float black = max(max(shaft, room), max(roof, wall));
      paint = mix(paint, mix(mix(#1c2340, #05060e, n), #303854, flash * 0.4), black);
      vec2 pane = vec2((fract(at) - 0.5) * size, y - top + 2.2);
      float lit = step(abs(pane.x), 0.9) * step(abs(pane.y), 1.5) * step(0.35, tower.z);
      lit = max(lit, step(abs(pane.x), 0.6) * step(abs(pane.y + 10.0), 1.0) * step(0.6, tower.z));
      paint = mix(paint, #ff9c30, lit);
      lamps = max(lamps * (1.0 - black), lit);
    }
    shine = (#ff8820 * lamps * 0.45) + (#a0b0ff * ((halo * 0.35) + (bolt * 0.6)));`,
  wizardofwines: /* glsl */`
    // The Wizard of Wines: grapes ripe for the picking, vine leaves, and the ravens that keep watch
    vec2 cell, p = spot + (side.xy * 90.0);
    float sun = dndCloud(vec3(spot / 30.0, (time * 0.10) + (side.z * 9.0))).x;
    float edge = dndHexes(p / 7.6, cell);
    vec3 own = dndHash(vec3(cell, 4.0));
    // Each grape's a ball. How far this is from its middle comes from how far it is from its edge
    vec2 mid = cell;
    float round_ = smoothstep(0.0, 0.42, edge), hue = own.x;
    paint = mix(#14040c, mix(#4c1048, mix(#8c1c50, #6c3090, hue), own.y), sqrt(round_));
    float bloom = smoothstep(0.35, 0.65, dndNoise(vec3(p / 3.6, 8.0)).x);
    paint = mix(paint, #a088c8, bloom * round_ * 0.25);
    float wet = smoothstep(0.30, 0.44, edge) * smoothstep(0.40, 0.75, sun);
    paint = mix(paint, #ffd0e8, wet * 0.65);
    vec3 which;
    vec2 at = dndPlace(p + 13.0, 31.0, which);
    at = dndTurn(at, (which.x * 6.28) + (sin((time * 0.8) + (which.y * 9.0)) * 0.12));
    float shown = step(0.22, which.z);
    paint *= 1.0 - (dndIcon(@vine-leaf, at + vec2(0.10, 0.10)) * shown * 0.55);
    float leaf = dndIcon(@vine-leaf, at) * shown;
    paint = mix(paint, mix(#3c6c1c, #b0c840, clamp(sun + (at.y * 0.25), 0.0, 1.0)), leaf);
    float fly = (fract((time * 0.06) + side.y) - 0.5) * 170.0;
    dndUnit = 12.0;
    vec2 wing = (spot - vec2(fly, (sin(time * 1.3) * 5.0) + ((side.z - 0.5) * 30.0))) / 12.0;
    float raven = dndIcon(@raven, vec2(-wing.x, wing.y));
    paint = mix(paint, #08060c, raven);
    shine = #ff80b0 * wet * (1.0 - leaf) * (1.0 - raven) * 0.12;`,
  bonegrinder: /* glsl */`
    // Old Bonegrinder: one windmill, turning under a sickly moon on the side that's on top. Nobody asks what's in the pies
    vec3 murk = dndCloud(vec3((spot.x + (time * 2.0)) / 30.0, spot.y / 13.0, (time * 0.05) + (side.x * 9.0)));
    paint = mix(#38401c, #98984c, smoothstep(0.2, 0.8, murk.x));
    float top = smoothstep(0.90, 0.95, abs(normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))).z));
    // It's wherever there's room beside the number: above it, in a corner, or in the middle of a d4
    vec3 where = vec3(0.0, 1.16, 0.50);
    if ( dndReach > 80.0 ) where = vec3(-0.68, 0.02, 0.30);
    else if ( dndReach > 55.0 ) {
      // Three sides of a d4 lean towards you, so it's only the nearest
      where = vec3(0.0, 0.0, 0.52);
      vec3 eye = normalize(dndEye) + vec3(0.05, 0.03, 0.01), n = sign(dndFacing) * 0.57735;
      top = step(max(dot(n * vec3(1.0, -1.0, -1.0), eye), max(dot(n * vec3(-1.0, 1.0, -1.0), eye), dot(n * vec3(-1.0, -1.0, 1.0), eye))), dot(n, eye));
    }
    else if ( dndReach > 50.0 ) where = vec3(-0.66, 0.64, 0.36);
    else if ( dndReach > 43.0 ) where = vec3(0.0, 0.90, 0.33);
    dndUnit = where.z * dndReach;
    vec2 at = (q - where.xy) / where.z;
    float soft = clamp(1.2 * dndPixel / dndUnit, 0.02, 0.2);
    vec2 moon = at - vec2(0.10, 0.12);
    paint = mix(paint, #e8e888, exp(-dot(moon, moon) * 0.9) * 0.6 * top);
    paint = mix(paint, #f4f4b8, smoothstep(0.78 + soft, 0.78 - soft, length(moon)) * top);
    // The mill leans a little, and so does its cap
    vec2 mill = at + vec2(at.y * 0.10, 0.05);
    float body = smoothstep(soft, -soft, abs(mill.x) - mix(0.17, 0.34, clamp((0.2 - mill.y) / 1.05, 0.0, 1.0))) * step(-0.95, mill.y) * step(mill.y, 0.2);
    body = max(body, smoothstep(soft, -soft, length((mill - vec2(0.0, 0.2)) / vec2(0.23, 0.26)) - 1.0));
    float lamp = step(abs(mill.x), 0.065) * step(abs(mill.y + 0.32), 0.09) * top;
    vec2 sail = dndTurn(mill - vec2(0.0, 0.18), time * 0.55);
    float turn = floor((atan(sail.y, sail.x) / 1.5708) + 0.5) * 1.5708;
    sail = dndTurn(sail, -turn);
    float arm = smoothstep(soft, -soft, abs(sail.y) - 0.035) * step(sail.x, 1.0) * step(0.0, sail.x);
    vec2 slat = abs(vec2(sail.x - 0.62, sail.y - 0.13)) - vec2(0.36, 0.12);
    float cloth = smoothstep(soft, -soft, max(slat.x, slat.y));
    float laths = cloth * max(step(0.30, abs(fract(sail.x * 7.0) - 0.5)), step(-0.035, slat.y));
    float torn = cloth * step(0.35, dndHash(vec3(floor((sail.x * 7.0) + 0.5), turn, 5.0)).x);
    paint = mix(paint, mix(#241c14, #54442c, clamp(0.4 - (mill.x * 1.8), 0.0, 1.0)), body * top);
    paint = mix(paint, #ffb040, lamp);
    float dark = max(arm, max(laths, torn * 0.7)) * top;
    paint = mix(paint, #18100c, dark);
    shine = #ff9020 * lamp * (1.0 - dark) * 0.5;`,

  /* ---- Mythic Odysseys of Theros ---- */
  nyx: /* glsl */`
    // Nyx, the gods' own night, full of stars
    vec3 far = dndDeep(16.0), sky = dndCloud((far / 25.0) + vec3(time * 0.04, 0.0, side.x * 0.01));
    paint = mix(#080824, #38207c, smoothstep(0.30, 0.75, sky.x));
    paint = mix(paint, #a04cb8, smoothstep(0.58, 0.85, sky.y) * 0.65);
    paint = mix(paint, #2878c0, smoothstep(0.60, 0.85, sky.z) * 0.55);
    float stars = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      vec3 own;
      float n = float(i), off = dndSpeck((dndDeep(4.0 + (n * 12.0)) + (n * 31.0)) / mix(8.5, 6.0, n), own);
      stars = max(stars, smoothstep(mix(0.13, 0.10, n) * (0.5 + own.z), 0.02, off) * (0.55 + (0.45 * sin((time * (0.8 + own.x)) + (own.y * 40.0)))) * mix(1.0, 0.6, n));
    }
    paint = mix(paint, #ffffff, stars);
    shine = #d8e0ff * stars * 0.6;
    rim = #7868e0;
    glow = #c0c8ff * stars * 0.45;`,
  akros: /* glsl */`
    // Akros, as its potters tell it: heroes and beasts, marching round and round the vase
    vec2 p = spot + vec2(side.x * 90.0, side.y * 60.0);
    float clay = dndCloud(vec3(p / vec2(24.0, 5.0), 4.0)).x;
    paint = mix(#a84820, #e08448, clay);
    float tall = 34.0, row = floor(p.y / tall), y = p.y - (row * tall), way = mod(row, 2.0) < 0.5 ? 1.0 : -1.0;
    // The key pattern, a square at a time. Each number is a row of eight squares, as bits
    float slip = 0.0;
    vec2 key = vec2(mod(p.x * way / 1.45, 8.0), y / 1.45);
    if ( key.y < 8.0 ) {
      float at = floor(key.y) - 1.0;
      float bits = at == 0.0 ? 255.0 : at == 1.0 ? 1.0 : at == 2.0 ? 57.0 : at == 3.0 ? 45.0 : at == 4.0 ? 33.0 : at == 5.0 ? 63.0 : 0.0;
      slip = step(1.0, mod(bits / exp2(floor(key.x)), 2.0));
    }
    slip = max(slip, max(dndLine(y - 0.35, 0.45), dndLine(y - 11.6, 0.45)));
    float x = (p.x - (time * 3.4 * way)) / 22.0, cell = floor(x);
    float own = dndHash(vec3(cell, row, 8.0)).x;
    float id = own < 0.34 ? @spartan : own < 0.52 ? @spartan-helmet : own < 0.70 ? @trireme : own < 0.85 ? @minotaur : @horse-head;
    dndUnit = 9.8;
    vec2 at = vec2((fract(x) - 0.5) * 22.0 * way, y - 22.4 - abs(sin((time * 2.0) + cell) * 0.7)) / 9.8;
    slip = max(slip, dndIcon(id, at));
    paint = mix(paint, #1c0e0a, slip * 0.94);
    // Old glaze, that shines as it turns
    float gleam = pow(0.5 + (0.5 * sin((spot.x * 0.06) + (spot.y * 0.015) - (time * 0.6))), 6.0);
    paint += #ffd8a8 * gleam * mix(0.10, 0.22, slip);`,
  returned: /* glsl */`
    // The Returned: those who left the Underworld without their names. One mask of gold on each side, on the last river
    vec2 p = spot + (side.xy * 90.0);
    vec3 run = dndCloud(vec3(p.x / 34.0, (p.y + (time * 4.0)) / 9.0, time * 0.12));
    paint = mix(#080c18, #344c60, smoothstep(0.25, 0.85, run.x));
    paint = mix(paint, #88a8b0, smoothstep(0.05, 0.0, abs(run.y - 0.5)) * 0.14);
    // It's wherever there's room beside the number: above it, in a corner, or in the middle of a d4
    vec3 where = vec3(0.0, 1.12, 0.42), which = side;
    if ( dndReach > 80.0 ) where = vec3(-0.68, 0.0, 0.26);
    else if ( dndReach > 55.0 ) where = vec3(0.0, 0.0, 0.45);
    else if ( dndReach > 50.0 ) where = vec3(-0.70, 0.62, 0.30);
    else if ( dndReach > 43.0 ) where = vec3(0.0, 0.89, 0.28);
    dndUnit = where.z * dndReach;
    vec2 at = dndTurn((q - where.xy) / where.z, sin((time * 0.5) + (which.x * 20.0)) * 0.12);
    float soft = clamp(1.6 * dndPixel / dndUnit, 0.02, 0.2);
    // A long, still face that narrows to the chin, beaten out of sheet gold
    float x = abs(at.x), wide = 0.60 * (1.0 + (0.22 * min(at.y, 0.3))), round_ = length(vec2(x / wide, at.y / 0.90));
    float mask = smoothstep(soft, -soft, (round_ - 1.0) * 0.6);
    // Hollow eyes that slope down at the outside, and a mouth that has forgotten what it was saying
    vec2 eye = vec2(x - 0.26, at.y - 0.12 + ((x - 0.26) * 0.45));
    float hole = smoothstep(soft, -soft, (length(eye / vec2(0.18, 0.105)) - 1.0) * 0.12);
    float mouth = smoothstep(soft, -soft, (length(vec2(x / 0.15, (at.y + 0.50 + (x * x * 2.5)) / 0.055)) - 1.0) * 0.06);
    float brow = smoothstep(0.07, 0.0, abs(at.y - 0.32 + (x * 0.42))) * smoothstep(0.52, 0.40, x) * step(0.05, x);
    float nose = smoothstep(0.09, 0.03, x) * smoothstep(-0.26, -0.18, at.y) * smoothstep(0.36, 0.20, at.y);
    float beside = smoothstep(0.05, 0.0, abs(at.x - 0.10)) * smoothstep(-0.28, -0.18, at.y) * smoothstep(0.24, 0.05, at.y);
    float light = 0.5 + (0.5 * sin((time * 0.7) + (which.y * 20.0) + (at.x * 1.6)));
    float bulge = sqrt(max(1.0 - (round_ * round_), 0.0)), lit = (bulge * 0.62) + (at.y * 0.22) - (at.x * 0.38) + (light * 0.14) + (brow * 0.20) + (nose * 0.18) - (beside * 0.28);
    vec3 gold = mix(#4c2808, #d09434, smoothstep(0.0, 0.55, lit));
    gold = mix(gold, #fff0b8, smoothstep(0.55, 1.05, lit));
    // A plain band across the forehead
    gold = mix(gold, #5c3408, smoothstep(0.035, 0.01, abs(abs(at.y - 0.56) - 0.06)) * 0.8);
    paint = mix(paint, #04060c, smoothstep(1.25, 0.75, length(at / vec2(0.85, 1.0))) * 0.55);
    paint = mix(paint, gold, mask);
    paint = mix(paint, #0c0810, max(hole, mouth) * mask);
    float soul = hole * smoothstep(0.085, 0.01, length(eye)) * light;
    paint = mix(paint, #a0f0ff, soul);
    shine = (#70d8ff * soul * 0.7) + (#ffc050 * mask * light * 0.05);`,

  /* ---- Vecna: Eve of Ruin ---- */
  eyeandhand: /* glsl */`
    // The Eye and the Hand of Vecna, set in gold knotwork on black, as on the book's other cover
    vec2 p = spot + (side.xy * 90.0);
    float grain = dndCloud(vec3(p / 26.0, 3.0 + (time * 0.02))).x;
    paint = mix(#08070a, #343038, smoothstep(0.16, 0.05, abs(fract(grain * 17.0) - 0.5)) * 0.8);
    float size = 42.0;
    vec2 cell = floor(p / size), in_ = ((p / size) - cell - 0.5) * size;
    // Rings that pass over and under each other
    float gold = 0.0, over = -1.0, round_ = 0.0;
    for ( int i = 0; i < 9; i++ ) {
      vec2 to = in_ - ((vec2(i % 3, i / 3) - 1.0) * size);
      float away = length(to) - (size * 0.60), a = atan(to.y, to.x), high = sin(a * 4.0), band = smoothstep(2.0, 1.5, abs(away));
      if ( band > 0.0 && high > over ) { over = high; gold = band; round_ = away / 1.8; }
    }
    float gleam = pow(0.5 + (0.5 * sin((dot(spot, vec2(0.05, 0.08))) - (time * 1.1) + (side.z * 9.0))), 6.0);
    vec3 metal = mix(#8c5410, #f4c04c, clamp(0.55 + (round_ * 0.45), 0.0, 1.0));
    metal = mix(metal, #3c1c04, smoothstep(0.65, 0.95, abs(round_)));
    metal = mix(metal, #fff4c8, gleam * smoothstep(0.7, 0.0, abs(round_ - 0.2)));
    paint = mix(paint, metal, gold);
    vec3 own = dndHash(vec3(cell, side.x * 50.0) + 5.0);
    float eye = mod(cell.x + cell.y, 2.0), soft = clamp(dndPixel / 14.0, 0.03, 0.3);
    dndUnit = 15.5;
    vec2 at = in_ / dndUnit;
    float hand = dndIcon(@severed-hand, dndTurn(at, sin((time * 0.8) + (own.y * 20.0)) * 0.14)) * (1.0 - eye);
    paint = mix(paint, mix(#8c8478, #fcf4e4, smoothstep(-0.8, 0.5, at.y + (at.x * 0.3))), hand);
    // A lozenge of gold, with the Eye in it
    float setting = (abs(at.x) + abs(at.y)), stone = smoothstep(0.98 + soft, 0.98 - soft, setting) * eye;
    float bevel = smoothstep(0.06, 0.0, abs(setting - 0.80));
    paint = mix(paint, mix(mix(#a86c18, #f8cc60, clamp(0.5 + (at.y * 0.6) - (at.x * 0.3) + (gleam * 0.5), 0.0, 1.0)), #4c2808, bevel * 0.8), stone);
    float turn = fract((time * 0.09) + own.x), open = smoothstep(0.02, 0.07, turn) * smoothstep(0.98, 0.93, turn);
    float lid = (0.40 * open * (1.0 - (at.x * at.x * 3.2))) - abs(at.y), ball = smoothstep(-soft * 0.5, soft * 0.5, lid) * step(abs(at.x), 0.56) * eye;
    vec2 look = at - vec2(sin((time * 0.8) + (own.y * 40.0)) * 0.16, 0.0);
    float iris = length(look), slit = smoothstep(0.09, 0.05, abs(look.x) + (abs(look.y) * 0.12));
    vec3 inside = mix(#ff70e0, #58106c, smoothstep(0.08, 0.32, iris));
    inside = mix(inside, #14041c, smoothstep(0.31, 0.36, iris));
    inside = mix(inside, #080008, slit * step(iris, 0.31));
    paint = mix(paint, #241004, smoothstep(0.10, 0.0, abs(lid)) * step(abs(at.x), 0.60) * stone);
    paint = mix(paint, inside, ball);
    shine = (#e040d0 * ball * smoothstep(0.34, 0.10, iris) * (1.0 - slit) * 0.45) + (#ffc050 * gold * gleam * 0.12);`,
  sevenparts: /* glsl */`
    // The Rod of Seven Parts: green crystal in a slate mount that runs right round it
    vec2 p = dndTurn(spot, (side.x - 0.5) * 1.6), far = p + (dndTurn(dndShift(9.0), (side.x - 0.5) * 1.6));
    vec3 own, deep;
    float edge = dndTiles((p / 21.0) + (side.yz * 40.0), own), under = dndTiles((far / 15.0) + (side.zy * 60.0), deep);
    float move = dndNoise(vec3(far / 17.0, time * 0.25)).x;
    paint = mix(#043c2c, #2ca478, clamp((deep.x * 0.55) + (move * 0.45), 0.0, 1.0));
    paint = mix(paint, #98f0cc, smoothstep(0.06, 0.0, under) * 0.35);
    paint = mix(paint, #b8f4dc, own.y * own.y * 0.42 * (0.7 + (0.3 * sin((time * 0.8) + (own.z * 20.0)))));
    paint = mix(paint, #f0fff8, smoothstep(0.045, 0.01, edge) * 0.75);
    // The mount is two bands, that each go right round the die and cross, so they join up from side to side. A d2 is flat
    vec3 pole = vec3(0.36, 0.80, 0.48), ahead = normalize(cross(pole, vec3(1.0, 0.0, 0.0))), third = cross(pole, ahead);
    vec3 on = dndReach > 80.0 ? vec3(spot.y - 44.0, spot.x + 60.0, 60.0) : vec3(dot(dndSpot, pole), dot(dndSpot, ahead), dot(dndSpot, third));
    bool other = abs(on.y) < abs(on.x);
    float high = other ? on.y : on.x, along = atan(on.z, other ? on.x : on.y) * 12.0 * 13.0 / 6.2832;
    float band = abs(high), stone = smoothstep(9.4, 8.8, band);
    vec3 slate = mix(#38384c, #8c8ca8, dndCloud(vec3(p / 8.0, 7.0)).x);
    float cut = max(dndLine(band - 6.6, 0.35), dndLine(mod(along + (sin(high * 0.35) * 2.6), 13.0) - 6.5, 0.35) * step(band, 6.3));
    slate = mix(slate, #14141e, cut * 0.9);
    slate = mix(slate, #c8c8e0, smoothstep(0.9, 0.2, abs(band - 8.4)) * 0.6);
    paint = mix(paint, paint * 0.25, smoothstep(12.0, 9.0, band) * (1.0 - stone));
    paint = mix(paint, slate, stone);
    shine = #40ffa8 * smoothstep(0.55, 0.85, move) * 0.12 * (1.0 - stone);`,
  kas: /* glsl */`
    // Kas the Betrayer: black plate, chased with gold, and his red cloak blown across it
    vec2 p = spot + vec2(side.x * 90.0, side.y * 13.0);
    float bay = (fract(p.x / 46.0) - 0.5) * 46.0, down = (p.y + (bay * bay * 0.012)) / 12.5, lame = floor(down), up = fract(down);
    float rough = dndNoise(vec3(p.x / 2.0, down * 9.0, 3.0)).x;
    paint = mix(#14100e, #8c8074, clamp((up * up * 0.75) + ((rough - 0.5) * 0.16), 0.0, 1.0));
    float sweep = pow(0.5 + (0.5 * sin((spot.x * 0.06) + (lame * 0.8) - (time * 0.8) + (side.z * 9.0))), 7.0);
    paint = mix(paint, #f0e8dc, sweep * up * 0.55);
    paint = mix(paint, #040303, smoothstep(0.10, 0.0, up));
    // The gold along each plate, and its rivets
    float trim = smoothstep(0.05, 0.02, abs(up - 0.86)), wave = smoothstep(0.07, 0.03, abs(up - 0.52 - (sin(p.x * 0.9) * 0.14)));
    vec2 rivet = vec2((fract((p.x / 11.5) + (mod(lame, 2.0) * 0.5)) - 0.5) * 11.5, (up - 0.22) * 12.5);
    float stud = smoothstep(1.35, 0.95, length(rivet));
    paint = mix(paint, mix(#805018, #f0c468, sweep), max(trim, wave * 0.55));
    paint = mix(paint, mix(#5c3810, #ffe4a0, clamp(0.5 + ((rivet.y - rivet.x) * 0.4), 0.0, 1.0)), stud);
    // The cloak
    vec2 c = dndTurn(spot, 0.6 + ((side.z - 0.5) * 1.2));
    float blow = (dndNoise(vec3(c.x / 21.0, time * 0.45, side.x * 20.0)).x - 0.5) * 17.0, hem = c.y + blow + (dndReach * 0.12);
    float cloth = smoothstep(0.35, -0.35, hem);
    float fold = 0.5 + (0.5 * sin((c.x * 0.42) + (dndNoise(vec3(c.x / 17.0, (c.y / 26.0) + (time * 0.35), side.y * 9.0)).x * 9.0) + (c.y * 0.08)));
    vec3 red = mix(#380408, #cc1c20, smoothstep(0.05, 0.85, fold));
    red = mix(red, #ff7c60, smoothstep(0.86, 1.0, fold) * 0.5);
    red = mix(red, #e0ac50, smoothstep(0.55, 0.35, abs(hem + 2.2)));
    paint *= mix(1.0, 0.30, smoothstep(5.0, 0.0, hem) * (1.0 - cloth));
    paint = mix(paint, red, cloth);
    shine = #ffc070 * sweep * max(trim, stud) * (1.0 - cloth) * 0.10;`,

  /* ---- The Wild Beyond the Witchlight ---- */
  witchlight: /* glsl */`
    // The Witchlight Carnival at dusk: soap bubbles drifting up, and fey lights that dance between them
    vec3 air = dndCloud(vec3(spot / 38.0, (time * 0.08) + (side.x * 9.0)));
    paint = mix(#e06c94, #3c2878, smoothstep(-1.1, 1.0, q.y + ((air.x - 0.5) * 1.6)));
    paint = mix(paint, #2c8c98, smoothstep(0.55, 0.80, air.y) * 0.6);
    float skins = 0.0;
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i);
      vec3 which;
      vec2 at = dndPlace(spot + (side.xy * 90.0) + (n * 17.0) - vec2(sin((time * 0.5) + n) * 4.0, time * mix(1.6, 4.0, n / 2.0)), 17.0 + (n * 8.0), which);
      at /= mix(0.65, 1.0, which.x);
      at += vec2(sin((atan(at.y, at.x) * 3.0) + (time * 2.0)), 0.0) * 0.02;
      float r = length(at), there = step(0.40, which.z), body = smoothstep(1.0, 0.94, r) * there;
      vec3 film = 0.5 + (0.5 * cos(6.2832 * ((r * 1.3) + (atan(at.y, at.x) * 0.16) + (time * 0.12) + which.y + vec3(0.0, 0.33, 0.67))));
      float skin = smoothstep(0.55, 0.98, r) * body;
      paint = mix(paint, mix(film, #ffffff, 0.35), (skin * 0.85) + (body * 0.10));
      float spot_ = max(smoothstep(0.20, 0.10, length((at - vec2(-0.42, 0.45)) * vec2(1.0, 1.5))), smoothstep(0.10, 0.05, length(at - vec2(0.45, -0.48))) * 0.7) * there;
      paint = mix(paint, #ffffff, spot_);
      skins = max(skins, spot_);
    }
    float lights = 0.0;
    vec3 tint = vec3(0.0);
    for ( int i = 0; i < 6; i++ ) {
      float n = float(i), t = (time * mix(0.35, 0.6, fract(n * 0.37))) + (n * 2.4) + (side.z * 30.0);
      vec2 off = spot - (vec2(sin(t) + (0.45 * sin((t * 2.7) + n)), cos((t * 0.8) + n) + (0.4 * sin(t * 2.1))) * dndReach * 1.1);
      float near = exp(-length(off) / 1.6) * (0.65 + (0.35 * sin((time * 3.0) + (n * 2.0))));
      vec3 tone = mod(n, 3.0) < 1.0 ? #ffe070 : mod(n, 3.0) < 2.0 ? #ff90d8 : #80f8d8;
      lights = max(lights, near);
      tint += tone * near;
    }
    paint = mix(paint, #fffce8, smoothstep(0.35, 0.8, lights)) + (tint * 0.55);
    shine = (tint * 0.55) + (vec3(0.10) * skins);
    glow = tint * 0.75;`,
  prismeer: /* glsl */`
    // Prismeer, a fairy land broken into splinters: eight mirrors round each number, as everything there goes by eights. It doesn't move
    float r = length(spot), a = atan(spot.y, spot.x) + (side.x * 6.28);
    float wedge = 6.2832 / 8.0, fold = abs(mod(a, wedge) - (wedge * 0.5));
    vec2 p = vec2(cos(fold), sin(fold)) * r;
    vec2 drift = vec2(sin(side.y * 9.0), cos(side.z * 9.0)) * 17.0;
    vec3 own, small;
    float edge = dndTiles((p + drift) / 12.5, own) * 12.5;
    float fine = dndTiles((dndTurn(p, 0.7) - (drift * 1.4)) / 6.8, small) * 6.8;
    vec3 tone = own.z < 0.2 ? #e87cc0 : own.z < 0.4 ? #58c8b8 : own.z < 0.6 ? #7c64d8 : own.z < 0.8 ? #f0b860 : #4c94e0;
    vec3 other = small.z < 0.33 ? #b048b0 : small.z < 0.66 ? #389078 : #4c48b0;
    paint = mix(tone, other, 0.45 + (0.25 * sin(small.x * 20.0)));
    float turn = pow(0.5 + (0.5 * sin((own.x * 40.0) + (dot(p, own.xy - 0.5) * 0.12))), 6.0);
    paint = mix(paint, #ffffff, turn * 0.35);
    paint = mix(paint * mix(0.62, 1.0, smoothstep(0.0, 1.8, edge)), #fff4ff, smoothstep(0.65, 0.15, edge) * 0.8);
    paint = mix(paint, #fff4ff, smoothstep(0.35, 0.05, fine) * 0.25);
    // Where the mirrors meet
    float seam = min(fold, (wedge * 0.5) - fold) * r;
    paint = mix(paint, #ffffff, smoothstep(0.7, 0.1, seam) * 0.35);
    shine = tone * turn * 0.16;`,
  jabberwock: /* glsl */`
    // The Jabberwock, with eyes of flame, whiffling through the tulgey wood
    vec2 p = spot + (side.xy * 90.0);
    vec3 fog = dndCloud(vec3((p.x + (time * 2.0)) / 30.0, p.y / 17.0, time * 0.09));
    paint = mix(#0c1c14, #54785c, smoothstep(0.25, 0.85, fog.x));
    float blaze = 0.0, eyes = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i);
      vec3 which;
      vec2 at = dndPlace(p + (n * vec2(23.0, 14.0)), 36.0 - (n * 9.0), which);
      at = dndTurn(at, (which.x - 0.5) * 0.7);
      float when = fract((time * 0.14) + which.y), open = smoothstep(0.0, 0.06, when) * smoothstep(0.80, 0.72, when) * step(0.25, which.z);
      vec2 eye = vec2(abs(at.x) - 0.42, at.y);
      // Slanted, with fire that streams up off the outer corners
      eye.y -= eye.x * 0.55;
      float lid = (abs(eye.y) / 0.21) - ((1.0 - pow(eye.x / 0.34, 2.0)) * open);
      float ball = smoothstep(0.18, -0.10, lid) * step(abs(eye.x), 0.34) * smoothstep(0.05, 0.3, open);
      float lick = dndNoise(vec3(at.x * 4.5, (at.y * 2.4) - (time * 2.1), which.x * 20.0)).x;
      float high = clamp((at.y + 0.05) / 0.95, 0.0, 1.0), stream = (0.34 * (1.0 - high)) - abs(eye.x - (high * 0.22) - ((lick - 0.5) * 0.55 * high));
      float fire = smoothstep(0.0, 0.18, stream) * step(-0.05, at.y) * smoothstep(0.95, 0.35, high + ((lick - 0.5) * 0.7)) * open;
      paint = mix(paint, mix(#d83808, #ffb030, smoothstep(0.05, 0.28, stream)), fire * 0.85);
      vec3 inside = mix(#fff8b0, #ff7010, smoothstep(0.05, 0.32, abs(eye.x)));
      inside = mix(inside, #200400, smoothstep(0.055, 0.03, abs(eye.x) + (abs(eye.y) * 0.12)));
      paint = mix(paint, inside, ball);
      blaze = max(blaze, fire * 0.55);
      eyes = max(eyes, ball);
      // Trees between the near ones and the far ones
      float size = 27.0 - (n * 6.0), x = (p.x + (sin((p.y / 11.0) + (n * 3.0)) * 2.8) + (n * 9.0)) / size;
      vec3 own = dndHash(vec3(floor(x), n, 17.0));
      float trunk = abs((fract(x) - 0.5) * size) - (1.5 + (own.x * 1.8)) - (dndNoise(vec3(p.x / 5.0, p.y / 6.5, n)).x * 1.4);
      float wood = smoothstep(0.35, -0.35, trunk);
      float vine = dndLine((fract((p.y + (p.x * 0.55) + (own.y * 30.0)) / 15.0) - 0.5) * 15.0 + (sin(p.x * 0.35) * 2.2), 0.55 + (0.3 * n)) * step(0.3, own.z);
      float dark = max(wood, vine * 0.85);
      paint = mix(paint, mix(#1c2c1c, #080c08, n), dark);
      blaze *= 1.0 - dark;
      eyes *= 1.0 - (dark * 0.9);
    }
    shine = (#ff6010 * blaze * 0.6) + (#ffa030 * eyes * 0.6);
    glow = (#ff5808 * blaze * 0.6) + (#ff9020 * eyes * 0.6);`,

  /* ---- Astral Adventurer's Guide ---- */
  astralsea: /* glsl */`
    // The Silver Void: a bright haze the stars always shine through, with pools of colour that lead elsewhere, and ships
    vec3 far = dndDeep(12.0) / 30.0, drift = dndCloud(far + vec3(time * 0.04, 0.0, time * 0.03));
    vec3 haze = dndCloud((far * vec3(1.0, 1.7, 1.0)) + (drift * 1.4) + 5.0);
    paint = mix(#23204c, #7078ac, smoothstep(0.25, 0.75, haze.x));
    float silver = smoothstep(0.045, 0.0, abs(haze.y - 0.5)) + (0.35 * smoothstep(0.12, 0.0, abs(haze.y - 0.5)));
    paint = mix(paint, #ccd4ec, silver * 0.50);
    vec3 own;
    float star = smoothstep(0.12, 0.02, dndSpeck(dndDeep(8.0) / 8.0, own)) * (0.6 + (0.4 * sin((time * 0.9) + (own.x * 40.0))));
    paint = mix(paint, #ffffff, star);
    vec3 which;
    vec2 at = dndPlace(spot + (side.xy * 90.0) + vec2(time * 1.3, 0.0), 44.0, which);
    if ( which.z < 0.40 ) {
      // A pool, slowly turning
      float r = length(at * vec2(1.0, 1.25)), arm = 0.5 + (0.5 * sin((atan(at.y, at.x) * 2.0) + (r * 8.0) - (time * 0.8)));
      vec3 tone = 0.5 + (0.5 * cos(6.2832 * (which.x + vec3(0.0, 0.33, 0.67))));
      float pool = smoothstep(0.78, 0.68, r);
      paint = mix(paint, mix(tone * 0.18, tone * 0.65, arm * smoothstep(0.75, 0.2, r)), pool);
      paint = mix(paint, #e8ecff, dndLine((r - 0.74) * dndUnit, 0.45));
      shine = tone * pool * arm * 0.22;
    }
    else {
      at.y += sin((time * 0.6) + (which.x * 6.0)) * 0.06;
      float ship = dndIcon(@galleon, at);
      paint = mix(paint, mix(#120c28, #2c2250, smoothstep(-0.6, 0.8, at.y)), ship);
    }
    shine += (#c8d4ff * silver * 0.08) + (#ffffff * star * 0.4);`,

  /* ---- Quests from the Infinite Staircase ---- */
  staircase: /* glsl */`
    // The Infinite Staircase: steps that go up whichever way they're looked at, and a door to somewhere on every landing
    const vec2 step2 = vec2(1.0, 1.7320508);
    vec2 p = (spot + (side.xy * 60.0)) / 29.0;
    vec4 middle = floor(vec4(p, p - vec2(0.5, 0.8660254)) / step2.xyxy) + 0.5;
    vec4 off = vec4(p - (middle.xy * step2), p - ((middle.zw + 0.5) * step2));
    bool first = dot(off.xy, off.xy) < dot(off.zw, off.zw);
    vec2 at = first ? off.xy : off.zw, place = first ? middle.xy * step2 : (middle.zw + 0.5) * step2;
    vec3 own = dndHash(vec3(floor((place * 2.0) + 0.5), side.z * 20.0));
    // Each block has a top, a left and a right
    float slope = abs(at.x) * 0.57735;
    bool top = at.y > slope;
    float worn = dndCloud(vec3(p * 2.2, 3.0)).x;
    // Someone's lamp, going up
    float lamp = pow(0.5 + (0.5 * sin((place.y * 1.1) + (place.x * 0.65) - (time * 0.7))), 5.0);
    paint = top ? mix(#5c5894, #a498c4, lamp) : at.x < 0.0 ? #38356c : #1d1b42;
    paint *= mix(0.82, 1.12, worn);
    float edge = min(abs(at.y - slope) * 0.866, top ? 9.0 : abs(at.x));
    edge = min(edge, 0.5 - max(dot(abs(at), vec2(0.5, 0.8660254)), abs(at.x)));
    paint = mix(paint, #c8a058, dndLine(edge * 29.0, 0.40) * 0.75);
    if ( !top && (own.x < 0.34) && ((at.x > 0.0) == (own.y < 0.5)) ) {
      vec2 on = vec2((abs(at.x) / 0.5) - 0.5, (at.y - slope + 0.57735) / 0.57735);
      float arch = on.y < 0.62 ? abs(on.x) : length(vec2(on.x, (on.y - 0.62) * 1.5));
      float frame = smoothstep(0.35, 0.33, arch) * step(0.04, on.y), door = smoothstep(0.27, 0.25, arch) * step(0.04, on.y);
      vec3 tone = 0.55 + (0.45 * cos(6.2832 * (own.z + vec3(0.0, 0.33, 0.67))));
      float open = 0.70 + (0.30 * sin((time * 0.6) + (own.z * 20.0)));
      paint = mix(paint, #d8b060, frame);
      paint = mix(paint, mix(tone, #ffffff, 0.35 * (1.0 - on.y)) * open, door);
      shine = tone * door * open * 0.45;
    }
    shine += #ffe0a0 * lamp * (top ? 0.05 : 0.0);`,

  /* ---- Journeys through the Radiant Citadel ---- */
  radiantcitadel: /* glsl */`
    // The Auroral Diamond at the heart of the Radiant Citadel. It's cut round each number, and its colour changes with its mood
    float r = length(q), a = atan(q.y, q.x) + 0.3927, sector = floor(a / 0.7854);
    float turned = a - ((sector + 0.5) * 0.7854);
    vec2 fold_ = vec2(cos(turned), abs(sin(turned))) * r;
    // Its table, the stars round that, the kites, then the girdle
    float table = fold_.x - 0.70, star = fold_.y - ((0.98 - fold_.x) * 1.0355), kite = fold_.y - ((fold_.x - 0.98) * 0.75);
    float part = table < 0.0 ? 0.0 : star < 0.0 ? 1.0 : kite > 0.0 ? 2.0 : 3.0;
    float which = part == 2.0 ? floor((a / 0.7854) + 0.5) + 0.5 : sector + (part == 3.0 ? 0.25 * sign(turned) : 0.0);
    float faces = ((which + 0.5) * 0.7854) + (part * 0.9);
    float mood = (time * 0.018) + (dot(dndSpot, vec3(0.0016, 0.0011, 0.0013)));
    float light = 0.5 + (0.5 * cos(faces - (time * 0.30) - (side.x * 6.2832)));
    vec3 tone = 0.5 + (0.5 * cos(6.2832 * (mood + (0.10 * light) + (part * 0.035) + vec3(0.62, 0.95, 0.28))));
    float core = dndCore(52.0);
    vec3 deep = dndNoise(dndDeep(24.0) / 13.0);
    paint = part == 0.0 ? mix(tone * 0.16, tone * 0.42, deep.x) : mix(tone * 0.22, mix(tone, #ffffff, 0.35), light * light * mix(0.75, 1.0, deep.y));
    float edge = min(abs(table), part == 0.0 ? 9.0 : min(abs(star) * 0.69, part == 1.0 ? 9.0 : abs(kite) * 0.8));
    float line_ = dndLine(edge * dndReach, 0.32);
    paint = mix(paint, mix(tone, #ffffff, 0.65), line_ * 0.75);
    float bright = part == 0.0 ? 0.0 : light * light;
    shine = (tone * ((bright * 0.30) + (core * 0.20))) + (mix(tone, #ffffff, 0.5) * line_ * 0.15);
    rim = mix(tone, #ffffff, 0.35);
    glow = tone * ((bright * 0.22) + (core * 0.10));`
};
