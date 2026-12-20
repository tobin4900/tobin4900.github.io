"use client";

import { useState } from "react";

const devices = ["Android phone", "iPhone", "Tablet", "Laptop"];
const issues: Record<string, number[]> = {
  "Cracked screen": [2200, 4500, 3800, 5500],
  "Battery replacement": [1100, 1900, 1800, 2400],
  "Charging port": [700, 1300, 1000, 1500],
  "Water damage cleaning": [1500, 2500, 2000, 3000],
  "Speaker or microphone": [600, 1100, 900, 1200],
};

export function RepairPriceChecker() {
  const [d, setD] = useState(0);
  const [i, setI] = useState("Cracked screen");
  const price = issues[i][d];
  return (
    <div className="lp-r bg-white p-6 text-[color:var(--ink)] shadow-[0_20px_50px_-20px_rgba(0,0,0,.35)] sm:p-7">
      <p className="text-lg font-semibold">Check your repair price</p>
      <p className="lp-muted mt-1 text-sm">Pick your device and the problem. Estimate only; final price after a free check.</p>
      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-medium">Device</legend>
        <div className="flex flex-wrap gap-2">
          {devices.map((x, n) => (
            <button key={x} type="button" aria-pressed={d === n} onClick={() => setD(n)}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium ${d === n ? "lp-accent-bg border-transparent" : "lp-line"}`}>{x}</button>
          ))}
        </div>
      </fieldset>
      <div className="mt-4">
        <label htmlFor="issue" className="mb-2 block text-sm font-medium">Problem</label>
        <select id="issue" value={i} onChange={(e) => setI(e.target.value)} className="lp-input">
          {Object.keys(issues).map((x) => <option key={x}>{x}</option>)}
        </select>
      </div>
      <div className="lp-soft lp-r mt-5 flex items-end justify-between p-4">
        <div><p className="lp-muted text-xs">Estimated price</p><p className="text-3xl font-bold">₹{price.toLocaleString("en-IN")}</p></div>
        <a href="#visit" className="lp-btn !px-4 !py-2.5 text-sm">Book a slot</a>
      </div>
    </div>
  );
}
