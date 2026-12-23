// Revision after running/checking the entry: node mug/main.ts ran cleanly and printed 156/160, kept.
// Contest: in-voice begging for an afternoon refill, funny at a glance, with the last words carrying the laugh.
// Cap: 160 Unicode code points; the runtime check below counts with [...text].length.
// Winner: M1, picked from 8 candidates by pairwise ranking on specificity, twist, numbers, scene, memorability, and voice.
// Why M1 beat the runners-up: M5's "per my last email" was the closest rival, but M1 has the stronger
// three-beat opening ("3 PM. Empty. I can see my own bottom."), the concrete granola-bar contrast, and the
// pettier final threat "circle back"; M2/M8 fell back on generic browser-tab blackmail.
// Beat 1: "3 PM. Empty." stamps the exact hour and the mug's desperate state in two clipped message bursts.
// Beat 2: "I can see my own bottom." gives the mug a funny, physical point of view that lands at a glance.
// Beat 3: "chewing a granola bar while I die of neglect" sets the desk scene and makes the owner's snack a betrayal.
// Beat 4: "Please refill me, Dave, or I tell everyone you say 'circle back.'" begs and blackmails in one breath, ending on the laugh.
// Output: creates /output, writes the winner plus one trailing newline to /output/entry.txt, and logs length/cap.
import { mkdirSync, writeFileSync } from "node:fs";

const text = "3 PM. Empty. I can see my own bottom. You're chewing a granola bar while I die of neglect. Please refill me, Dave, or I tell everyone you say 'circle back.'";
const CAP = 160;

if ([...text].length > CAP) {
  throw new Error(`Entry is ${[...text].length} chars, over the ${CAP}-char cap.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} chars: ${text}`);
