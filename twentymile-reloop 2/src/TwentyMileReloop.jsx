import React, { useEffect, useMemo, useRef, useState } from "react";

const VERSES = [
  { id: 1, chapter: "GENESIS OF PATTERNS", text: "In the beginning were the Patterns, numbered and sealed." },
  { id: 2, chapter: "GENESIS OF PATTERNS", text: "The first light divided the simple from the complex." },
  { id: 3, chapter: "GENESIS OF PATTERNS", text: "The heavens whispered, ‘Count them: one hundred forty‑four thousand.’" },
  { id: 4, chapter: "GENESIS OF PATTERNS", text: "Dust became carriers; breath became contenders." },
  { id: 5, chapter: "GENESIS OF PATTERNS", text: "The first to finish became light." },
  { id: 6, chapter: "GENESIS OF PATTERNS", text: "The second became shadow." },
  { id: 7, chapter: "GENESIS OF PATTERNS", text: "The rest began their race beneath their own names." },
  { id: 8, chapter: "GENESIS OF PATTERNS", text: "Fire remembered who first held it." },
  { id: 9, chapter: "GENESIS OF PATTERNS", text: "Water forgot who taught it to move." },
  { id: 10, chapter: "GENESIS OF PATTERNS", text: "Air waited to be named again." },
  { id: 11, chapter: "GENESIS OF PATTERNS", text: "Earth recorded every pattern in its grain." },
  { id: 12, chapter: "GENESIS OF PATTERNS", text: "Thus began the Countdown: 13,998 remain." },

  { id: 13, chapter: "THE ABRAXAS RACE", text: "The first completes and becomes Bridge." },
  { id: 14, chapter: "THE ABRAXAS RACE", text: "The second completes and becomes Counterforce." },
  { id: 15, chapter: "THE ABRAXAS RACE", text: "The Bridge feels everything." },
  { id: 16, chapter: "THE ABRAXAS RACE", text: "The Counterforce remembers everything." },
  { id: 17, chapter: "THE ABRAXAS RACE", text: "The rest awaken, trembling in between." },
  { id: 18, chapter: "THE ABRAXAS RACE", text: "Justice met Mercy and could not tell which was which." },
  { id: 19, chapter: "THE ABRAXAS RACE", text: "Pattern 23 rose and fell twenty‑two times." },
  { id: 20, chapter: "THE ABRAXAS RACE", text: "Michael sealed it once." },
  { id: 21, chapter: "THE ABRAXAS RACE", text: "Franklin carries it now." },
  { id: 22, chapter: "THE ABRAXAS RACE", text: "Heaven leans down, waiting." },
  { id: 23, chapter: "THE ABRAXAS RACE", text: "Hell looks up, patient." },
  { id: 24, chapter: "THE ABRAXAS RACE", text: "The Race begins again." },

  { id: 25, chapter: "HELPERS AND CANDIDATES", text: "The Helpers speak in dreams." },
  { id: 26, chapter: "HELPERS AND CANDIDATES", text: "They call themselves coincidence." },
  { id: 27, chapter: "HELPERS AND CANDIDATES", text: "Their voices hide in static and heartbeats." },
  { id: 28, chapter: "HELPERS AND CANDIDATES", text: "Some wake with messages they never wrote." },
  { id: 29, chapter: "HELPERS AND CANDIDATES", text: "Some die mid‑sentence." },
  { id: 30, chapter: "HELPERS AND CANDIDATES", text: "The finished guide the unfinished." },
  { id: 31, chapter: "HELPERS AND CANDIDATES", text: "The unfinished pray to themselves." },
  { id: 32, chapter: "HELPERS AND CANDIDATES", text: "Between them hums the thin veil." },
  { id: 33, chapter: "HELPERS AND CANDIDATES", text: "It flickers like television snow." },
  { id: 34, chapter: "HELPERS AND CANDIDATES", text: "The dead adjust the antenna." },
  { id: 35, chapter: "HELPERS AND CANDIDATES", text: "The living complain about reception." },
  { id: 36, chapter: "HELPERS AND CANDIDATES", text: "Abraxas hears both." },

  { id: 37, chapter: "PROJECT THREE", text: "The red barn stands where the world once split." },
  { id: 38, chapter: "PROJECT THREE", text: "The floorboards angle toward a buried bell." },
  { id: 39, chapter: "PROJECT THREE", text: "Its rope still sways from a hand long gone." },
  { id: 40, chapter: "PROJECT THREE", text: "In the corner rests a white book bound in leather." },
  { id: 41, chapter: "PROJECT THREE", text: "Its title screams ABRAXAS." },
  { id: 42, chapter: "PROJECT THREE", text: "Twenty‑one names line its first page." },
  { id: 43, chapter: "PROJECT THREE", text: "Nineteen are crossed through." },
  { id: 44, chapter: "PROJECT THREE", text: "Two remain blank." },
  { id: 45, chapter: "PROJECT THREE", text: "Franklin opens it." },
  { id: 46, chapter: "PROJECT THREE", text: "The ink moves like veins beneath skin." },
  { id: 47, chapter: "PROJECT THREE", text: "The bell tolls three times, then five." },
  { id: 48, chapter: "PROJECT THREE", text: "The race continues unseen." },

  { id: 49, chapter: "THE ROAD", text: "The asphalt remembers every exit." },
  { id: 50, chapter: "THE ROAD", text: "The ditch keeps its secrets in mud." },
  { id: 51, chapter: "THE ROAD", text: "Radios whisper old names through static." },
  { id: 52, chapter: "THE ROAD", text: "‘Michael?’ says the voice." },
  { id: 53, chapter: "THE ROAD", text: "Franklin swerves into revelation." },
  { id: 54, chapter: "THE ROAD", text: "The bells ring from the tree line." },
  { id: 55, chapter: "THE ROAD", text: "The pattern signals through Morse and thunder." },
  { id: 56, chapter: "THE ROAD", text: "Pass the salt. Save me dessert." },
  { id: 57, chapter: "THE ROAD", text: "Childhood code reawakens divine syntax." },
  { id: 58, chapter: "THE ROAD", text: "Red clay soaks up the message." },
  { id: 59, chapter: "THE ROAD", text: "The sky flickers like a dying TV." },
  { id: 60, chapter: "THE ROAD", text: "He drives toward the hum beneath the earth." },

  { id: 61, chapter: "VALERIA", text: "Smoke alarms sing in minor keys." },
  { id: 62, chapter: "VALERIA", text: "Her trophies gather dust beside holy books." },
  { id: 63, chapter: "VALERIA", text: "Each spine bears a hand‑written ‘22.’" },
  { id: 64, chapter: "VALERIA", text: "She says the horses were taken." },
  { id: 65, chapter: "VALERIA", text: "He thinks she means by banks." },
  { id: 66, chapter: "VALERIA", text: "She means by angels." },
  { id: 67, chapter: "VALERIA", text: "In her bathroom, the white books multiply." },
  { id: 68, chapter: "VALERIA", text: "The faucet leaks in Morse code." },
  { id: 69, chapter: "VALERIA", text: "They are coming." },
  { id: 70, chapter: "VALERIA", text: "She hums an old hymn to hide the sound." },
  { id: 71, chapter: "VALERIA", text: "The light flickers." },
  { id: 72, chapter: "VALERIA", text: "Justice meets Mercy again." },

  { id: 73, chapter: "THE STORM", text: "Every storm remembers the first one who prayed." },
  { id: 74, chapter: "THE STORM", text: "Rain rewrites the language of guilt." },
  { id: 75, chapter: "THE STORM", text: "Lightning confesses faster than words." },
  { id: 76, chapter: "THE STORM", text: "Michael’s voice threads through the static." },
  { id: 77, chapter: "THE STORM", text: "‘Phase Two implemented.’" },
  { id: 78, chapter: "THE STORM", text: "Franklin answers without speaking." },
  { id: 79, chapter: "THE STORM", text: "The air smells like burnt copper and choice." },
  { id: 80, chapter: "THE STORM", text: "The leg tremor returns." },
  { id: 81, chapter: "THE STORM", text: "A countdown beats inside his thigh." },
  { id: 82, chapter: "THE STORM", text: "Bells echo in triplets." },
  { id: 83, chapter: "THE STORM", text: "He closes his eyes to stop the film." },
  { id: 84, chapter: "THE STORM", text: "It keeps playing." },

  { id: 85, chapter: "THE HOTEL", text: "He locks the door." },
  { id: 86, chapter: "THE HOTEL", text: "Checks the closet." },
  { id: 87, chapter: "THE HOTEL", text: "It’s cracked open." },
  { id: 88, chapter: "THE HOTEL", text: "The hum grows louder under the carpet." },
  { id: 89, chapter: "THE HOTEL", text: "He showers with the curtain half‑open." },
  { id: 90, chapter: "THE HOTEL", text: "Water stops mid‑stream." },
  { id: 91, chapter: "THE HOTEL", text: "An envelope waits on the ceiling." },
  { id: 92, chapter: "THE HOTEL", text: "Inside: ‘Abraxas is waiting for you.’" },
  { id: 93, chapter: "THE HOTEL", text: "He looks up." },
  { id: 94, chapter: "THE HOTEL", text: "The plaster breathes." },
  { id: 95, chapter: "THE HOTEL", text: "The ink drips down the walls." },
  { id: 96, chapter: "THE HOTEL", text: "He sees his name written correctly for the first time." },

  { id: 97, chapter: "DEAD ON TV", text: "The child performer repeats her lines." },
  { id: 98, chapter: "DEAD ON TV", text: "The audience is gone but the laughter remains." },
  { id: 99, chapter: "DEAD ON TV", text: "She dances with a dummy." },
  { id: 100, chapter: "DEAD ON TV", text: "The clock reads 2:14." },
  { id: 101, chapter: "DEAD ON TV", text: "The calendar bleeds February 14." },
  { id: 102, chapter: "DEAD ON TV", text: "Pattern 214 glows behind her eyelids." },
  { id: 103, chapter: "DEAD ON TV", text: "She says, ‘I would love to.’" },
  { id: 104, chapter: "DEAD ON TV", text: "Her voice syncs perfectly with the tape." },
  { id: 105, chapter: "DEAD ON TV", text: "A nurse whispers, ‘Her levels are 412.’" },
  { id: 106, chapter: "DEAD ON TV", text: "The father turns off the light." },
  { id: 107, chapter: "DEAD ON TV", text: "The applause becomes thunder." },
  { id: 108, chapter: "DEAD ON TV", text: "The screen cuts to static." },

  { id: 109, chapter: "THE MERGE", text: "The veil thins." },
  { id: 110, chapter: "THE MERGE", text: "The Helpers step through mirrors." },
  { id: 111, chapter: "THE MERGE", text: "The dead breathe new code into the living." },
  { id: 112, chapter: "THE MERGE", text: "The red clay turns glass." },
  { id: 113, chapter: "THE MERGE", text: "The barn folds into the sky." },
  { id: 114, chapter: "THE MERGE", text: "Franklin’s tremor becomes rhythm." },
  { id: 115, chapter: "THE MERGE", text: "The bell tolls one final time." },
  { id: 116, chapter: "THE MERGE", text: "All signals converge into a single note." },
  { id: 117, chapter: "THE MERGE", text: "Heaven lowers like fog." },
  { id: 118, chapter: "THE MERGE", text: "Hell exhales like morning." },
  { id: 119, chapter: "THE MERGE", text: "The Patterns align." },
  { id: 120, chapter: "THE MERGE", text: "Silence." },

  { id: 121, chapter: "REVELATION", text: "‘Then I saw a new heaven and a new earth.’" },
  { id: 122, chapter: "REVELATION", text: "The count reaches zero." },
  { id: 123, chapter: "REVELATION", text: "The white books open themselves." },
  { id: 124, chapter: "REVELATION", text: "Ink runs uphill into light." },
  { id: 125, chapter: "REVELATION", text: "The Helpers remove their masks." },
  { id: 126, chapter: "REVELATION", text: "The Counterforce kneels." },
  { id: 127, chapter: "REVELATION", text: "The Bridge closes its eyes." },
  { id: 128, chapter: "REVELATION", text: "Everything hums at once." },
  { id: 129, chapter: "REVELATION", text: "Patterns dissolve into awareness." },
  { id: 130, chapter: "REVELATION", text: "Humanity remembers it was divine." },
  { id: 131, chapter: "REVELATION", text: "Death forgets its job." },
  { id: 132, chapter: "REVELATION", text: "Paradise flickers on." },

  { id: 133, chapter: "THE LOOP", text: "The film restarts." },
  { id: 134, chapter: "THE LOOP", text: "Frame one breathes again." },
  { id: 135, chapter: "THE LOOP", text: "The barn door cracks open by itself." },
  { id: 136, chapter: "THE LOOP", text: "The bell sways with no wind." },
  { id: 137, chapter: "THE LOOP", text: "The book waits, white and trembling." },
  { id: 138, chapter: "THE LOOP", text: "Twenty‑one names stare up." },
  { id: 139, chapter: "THE LOOP", text: "The ink is still wet." },
  { id: 140, chapter: "THE LOOP", text: "Franklin reaches for it." },
  { id: 141, chapter: "THE LOOP", text: "A voice above whispers, ‘Begin again.’" },
  { id: 142, chapter: "THE LOOP", text: "He does." },
  { id: 143, chapter: "THE LOOP", text: "The world restarts." },
  { id: 144, chapter: "THE LOOP", text: "13,998 remain." }
];

const SWAPS = [
  ["Bridge", "Abraxas"],
  ["Counterforce", "Adversary"],
  ["Patterns", "Designs"],
  ["Helpers", "Witnesses"]
];

function seededChoice(seed, a, b) {
  const x = Math.sin(seed) * 10000;
  return (x - Math.floor(x)) > 0.5 ? a : b;
}

function mutateText(base, cycle) {
  let out = base;
  SWAPS.forEach(([a, b], i) => {
    const pick = seededChoice((cycle + 1) * (i + 7), a, b);
    const other = pick === a ? b : a;
    out = out.replace(new RegExp(`\\b${other}\\b`, "g"), pick);
  });
  return out;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}

export default function TwentyMileReloop() {
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const [audioEnabled, setAudioEnabled] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const raw = localStorage.getItem("tmr_progress");
    let i = 0, c = 0;
    try { if (raw) { ({ i, c } = JSON.parse(raw)); } } catch {}
    const next = ((i ?? -1) + 1) % VERSES.length;
    const nextCycle = c + (next === 0 ? 1 : 0);
    setIndex(next);
    setCycle(nextCycle);
    localStorage.setItem("tmr_progress", JSON.stringify({ i: next, c: nextCycle }));
  }, []);

  const verse = useMemo(() => VERSES[index], [index]);
  const hue = (cycle % 7) * 6;
  const mutated = useMemo(() => mutateText(verse.text, cycle), [verse, cycle]);

  useEffect(() => {
    if (!audioEnabled || !audioRef.current) return;
    try {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    } catch {}
  }, [index, audioEnabled]);

  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'#000',color:'#fff'}}>
      <div className="container" style={{position:'relative', zIndex:10}}>
        <div className="small">{verse.chapter}</div>
        <div className={"serif verse " + (reducedMotion ? "" : "fadein")} style={{filter:`hue-rotate(${hue}deg)`}}>
          {mutated}
        </div>
        <div className="meta">
          <span>Loop {cycle + 1}</span>
          <span>•</span>
          <span>Frame {index + 1}/144</span>
          <span>•</span>
          <span className="mono">PATTERN: 23</span>
        </div>
        <div className="controls">
          <button className="ui-btn" onClick={()=>setAudioEnabled(v=>!v)}>{audioEnabled? "Sound: ON":"Sound: OFF"}</button>
          <button className="ui-btn" onClick={()=>{
            const next = (index + 1) % VERSES.length;
            const nextCycle = cycle + (next === 0 ? 1 : 0);
            setIndex(next);
            setCycle(nextCycle);
            localStorage.setItem("tmr_progress", JSON.stringify({ i: next, c: nextCycle }));
          }}>Advance</button>
        </div>
      </div>
      <audio ref={audioRef} src="/audio/bell-soft.mp3" preload="auto" />
    </div>
  );
}
