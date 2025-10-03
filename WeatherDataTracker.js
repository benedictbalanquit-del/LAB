/**
 * Weather Data Tracker (ULTRA Short Version)
 */

const d = [
    {d:"2025-01-01",t:30,h:70,c:"Sunny"},
    {d:"2025-01-02",t:22,h:90,c:"Rainy"},
    {d:"2025-01-03",t:32,h:65,c:"Sunny"}
];

const avgT = (data) => data.length ? data.reduce((s, r) => s + r.t, 0) / data.length : 0;

const filterC = (data, cond) => data.filter(r => r.c.toLowerCase() === cond.toLowerCase());
 
const hotDay = (data) => data.reduce((h, c) => (c.t > h.t ? c : h));


const groupC = (data) => data.reduce((g, r) => (g[r.c] = [...(g[r.c] || []), r], g), {});

const fetchN = (ms=1e3) => new Promise(r => setTimeout(() => {
    console.log("\n[ASYNC] New data fetched.");
    r([{d:"2025-01-04",t:25,h:75,c:"Cloudy"}]);
}, ms));

console.log("Avg Temp:", avgT(d).toFixed(2));
console.log("Rainy Days:", filterC(d, "rainy"));
console.log("Hottest Day:", hotDay(d));
console.log("Grouped Data:", groupC(d));

fetchN().then(newR => {
    d.push(...newR);
    console.log("Avg Temp after update:", avgT(d).toFixed(2));
});