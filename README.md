# Polyrun

Roll. Reshape. Plan ahead. Play: https://hamonraygames.github.io/polyrun/

Tap / Space / W / Up to jump (hold for higher). M mutes.

## Story: The Smoothing

Once the world was made of corners. Then the Smoothing began: a creeping force that rounds off every edge it touches. A corner that gets smoothed away is gone for good. Soon there will be nothing left but one Perfect Circle, with no edges, no gates, no rules.

You are a polygon, and the last sharp things alive are running. They run because a shape with corners can still go through the old gates, and a shape with none cannot. Every side you keep is a vote for a world with edges. Every side you lose is the Smoothing catching up.

- **The Dots** are the Smoothing's scouts: small circles that bite a side off you.
- **The Smoothers, the Circle and the rest** (planned) are its bigger forms. The Circle boss can't be hit head-on, because it has no corners to hit. You lure it into spikes and gate edges instead.
- **The gates** are the old defenses. Each one only lets a certain kind of shape through. Passing one proves the world still has edges.

The backdrop tells the same story: mountains of sharp triangles, ruined polygons half buried in the ground (some already rounded into domes by the Smoothing), and a huge pale octagon for a sun, the last great shape with corners, still burning, and a small cyan hexagon moon beside it.

The run never ends. The goal is to keep your corners, keep the combo, and go further than the Smoothing.

## Shapes and what they do

| Shape | Sides | Ability |
|---|---|---|
| Triangle | 3 | Fast. Fits slots. |
| Square | 4 | Steady. Fits slots. |
| Pentagon | 5 | Double jump. |
| Hexagon | 6 | Smashes walls. |
| Heptagon | 7 | Floaty long jump. Smashes walls. |
| Octagon | 8 | Heavy. Crushes spikes. Smashes walls. |

Shapes really roll: the body pivots on its lowest corner and tips over each edge, so a triangle lurches and an octagon rolls smoothly. There are no circles in the game, on purpose.

## Gates

| Gate | Needs |
|---|---|
| Wall | 6+ sides (smash it) |
| Slot | 4 sides or fewer (squeeze under it) |
| Tower | Pentagon or Heptagon (jump onto or over it) |
| Chasm | Pentagon (double jump) or Heptagon (long jump) |

Before every gate there are one or two orb stations. Each station has a high orb (jump for it) and a low orb (stay on the ground). Each orb shows the exact shape it turns you into. Exactly one orb in each station fits the next gate. In the first minute that orb is ringed in green.

A chip above your shape shows the next gate and how far away it is. A ring around you is green if your current shape fits, red if it doesn't.

## Shooting

Every tap jumps and fires one small copy of your shape in each direction, so a triangle fires 3 and an octagon fires 8. Shots bend a little toward nearby enemies. Square and octagon shots hit harder, heptagon shots home, octagon shots explode.

## Enemies

- **Dot**, **Drone** (flies, 2 hits), **Brute** (6 hits, bites 2 sides).
- **Jetpack**: hovers ahead, flashes "!", then dives at you.
- **Diver**: drops from the sky.
- **Chaser**: runs up from behind, with a warning on the left edge.
- **Scissors**: fly in, lock on, then dive at where you will be. Jump or shoot.
- **Hordes**: every so often a banner announces a mixed wave.
- **Boss, the Smoother**: a huge circle that charges and spits minions, with an arena of flat ground. Drops three power-ups.
- Hexagon or bigger plows through small enemies, and anyone can stomp them. A bite costs sides, and a triangle dies.
- Planned: Slider, Mimic, Gate Eater, Spinner, Pickup Thief, Ellipse, Fractal, Mirror, and more bosses.

## Hazards and tricks

- **Meteor showers**: a red ring on the ground shows where one lands. Jump the blast.
- **Bounce pads** fling you high into an arc of coins.
- **Berserk**: kills fill a meter. When it is full you go huge and fire nonstop for 7s.

## Power-ups

| Power-up | Effect |
|---|---|
| Mega | You grow and everything shatters. 6s |
| Ghost | You pass through everything except chasms. 6s |
| Auto-pick | The game picks the fitting orb for you. 8s |
| Slow-mo | The world slows down so you can plan. 3.6s |
| Rocket | You fly over everything, even chasms. 4s |
| Shield | Absorbs one deadly hit. |
| Rapid fire, Multi-shot, Pierce | Faster, doubled, or piercing shots. 7s |
| Ricochet, Blast, Homing | Shots bounce off the ground, explode, or seek enemies. 8s |
| Nuke | Kills every enemy nearby. |

## Terrain, momentum and loops

- The ground is rolling hills. The shape tilts on slopes.
- Slopes carry momentum: speed builds going downhill and bleeds going uphill (about 0.72x to 1.4x), and settles back to normal on flat ground. Hills flatten around every gate and orb, so gates are always met at normal speed.
- **Boost loops**: an optional full circle. Roll into the bottom of one and you loop the loop, invulnerable, and exit with a speed boost, extra score and combo. Jump over it if you don't want it.

## Sound

Procedural WebAudio, no asset files. The music runs in 8-bar sections: a groove, a build with snare rolls and a riser, then two drops with a rolling bass, chord stabs and a detuned lead riff. The kick ducks everything else. The key changes every 32 bars, and it gets faster with the run. Combo and power-ups add layers. Kills play a rising scale.

The backing track is "You So Zany" (80 BPM), looped and played through Web Audio. If it can't load, the procedural music takes over. The track reacts to the game:
- It speeds up with the run, up to 1.15x.
- A low-pass filter opens as the frenzy meter fills.
- It ducks on every kick, echoes on kills, muffles when you are hit, and tape-stops when you die.
- During the boss fight the old procedural music takes over.

The frenzy meter is filled by kills, jumps, shots, gates and loops, and drains slowly. As it fills, percussion layers are added on the track's beat grid: shaker, claps, congas, an off-beat chord skank, a tresillo cowbell, a fast arpeggio, and finally double kicks with whoops and crashes.

## Difficulty

Nothing ever stops ramping. Speed keeps rising past the first minute, gaps between obstacles shrink, waves grow, calm zones and loops get rarer, and later gates come with enemies on them. Running alone earns almost no score; kills, gates, loops and coins are what pay.

## Fairness

The game must always have a way to win:
- Every gate has an orb that fits it. No gate can be unwinnable through bad luck.
- Station spacing leaves time to land and jump again between orbs.
- Dots spawn only when no gate, spike, orb or power-up is in the zone where you'd meet them.
- Gates and orbs sit on flat ground, so hills never change the jump windows.

Checks (run with Node, no dependencies):

```
node test/run.js test/audit.js            # every gate has exactly one fitting orb per station
node test/run.js test/speed-at-hazards.js # terrain sorted, speed is about 1.0x at every hazard
node test/run.js test/bot.js 0 12         # a look-ahead bot plays seeds 0-11 for 90s each
```

A bot survived 90 seconds in 35 of 36 seeded runs (the one failure I looked at was the bot's own limits, not an unwinnable level). The tightest jump windows are about 0.2s, at towers and at the pentagon's chasm jump.

## Credits

Music: "You So Zany" by Jason Shaw, audionautix.com, licensed under Creative Commons Attribution 4.0 (https://creativecommons.org/licenses/by/4.0/).

Built by Hamonray Games.
