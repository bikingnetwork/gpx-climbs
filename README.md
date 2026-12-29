# gpx-climbs

Finds the climbs in a GPX or TCX file and says how long and how steep each one is. Plain JavaScript, no dependencies, works in the browser and in Node.

**[Try it with your own file](https://bikingnetwork.github.io/gpx-climbs/)**. The file stays in your browser.

## Install

```bash
npm install github:bikingnetwork/gpx-climbs
```

## Use

```js
import { readFileSync } from 'node:fs';
import { parseTrack, findClimbs } from 'gpx-climbs';

const points = parseTrack(readFileSync('sella-ronda.gpx', 'utf8'));
console.log(findClimbs(points)[0]);
```

The first climb of the [Sella Ronda](https://biking.network/routes/sella-ronda/), Passo Gardena from Corvara:

```js
{
  startKm: 0.35,
  endKm: 9.15,
  lengthKm: 8.8,
  gainM: 592,
  startEleM: 1525,
  topEleM: 2117,
  avgGrade: 6.7,
  maxGrade: 9,
  steepestAtKm: 6.8,
  score: 59196,
  category: '2'
}
```

Distances are in kilometres, heights in metres, gradients in percent. `maxGrade` is the steepest half kilometre, not the steepest metre, because a single metre in a GPS file is mostly noise.

From the command line:

```bash
npx github:bikingnetwork/gpx-climbs ride.gpx
npx github:bikingnetwork/gpx-climbs ride.gpx --json
```

## Checked on roads people know

| Climb | Length | Gain | Average | Category |
|---|---|---|---|---|
| Stelvio from Prato | 24.3 km | 1840 m | 7.6% | HC |
| Mont Ventoux from Bédoin | 20.8 km | 1591 m | 7.6% | HC |
| Col du Tourmalet from Luz | 18.25 km | 1402 m | 7.7% | HC |
| Alpe d’Huez | 13.6 km | 1124 m | 8.3% | HC |
| Sa Calobra | 9.75 km | 675 m | 6.9% | 1 |
| Mur de Huy | 1.2 km | 114 m | 9.5% | 4 |

The GPX files are on our [route pages](https://biking.network/routes/).

## How a climb is found

1. Heights are put on an even 50 m grid and averaged over 300 m.
2. A slope of 2% is subtracted from the profile. What is left grows only where the road is steeper than that, so a long false flat before a pass does not end up in the climb.
3. Every rise of that new line is a candidate. It ends once the line has dropped by 30 m, so a short dip does not cut a pass in two and a real descent does.
4. Rises under 50 m, under 500 m of road or under 3% on average are left out.

The category comes from length in metres times average gradient: HC from 80,000, then 64,000, 32,000, 16,000 and 8,000 for category 4. Race organisers also look at where the climb comes in the stage, so theirs may differ.

## Options

`findClimbs(points, options)`

| Option | Default | Meaning |
|---|---|---|
| `minGainM` | 50 | smallest height gain, m |
| `minLengthKm` | 0.5 | shortest climb, km |
| `minGrade` | 3 | lowest average gradient, % |
| `baseGrade` | 2 | flatter road is trimmed from the ends, % |
| `toleranceM` | 30 | how big a break a climb survives, m |
| `steepKm` | 0.5 | distance for `maxGrade`, km |
| `smoothKm` | 0.3 | averaging of heights, km; 0 switches it off |

`profile(points)` returns the smoothed profile if you want to draw it.

## Limits

- A file without heights gives an empty list. Our [GPX editor](https://biking.network/gpx/) can add them.
- The foot and the top may be off by about 150 m because of the averaging.
- Very short ramps get flattened. For walls under 500 m lower `minLengthKm`, `smoothKm` and `steepKm`.

## Licence

MIT. Made by [Biking Network](https://biking.network). Found a file that gives a strange result? Open an issue and attach it.
