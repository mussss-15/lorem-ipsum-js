#!/usr/bin/env node
"use strict";

function usage() {
  console.log(`Usage: node lorem-ipsum.js [--words N | --paragraphs N]

Generate placeholder lorem ipsum words or paragraphs.`);
}

const WORDS = [
  "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
  "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
  "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud", "exercitation",
  "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo", "consequat",
  "duis", "aute", "irure", "in", "reprehenderit", "voluptate", "velit", "esse",
  "cillum", "fugiat", "nulla", "pariatur", "excepteur", "sint", "occaecat", "cupidatat",
];

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  usage();
  process.exit(0);
}

let mode = "paragraphs", count = 2;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--words" && args[i + 1]) { mode = "words"; count = parseInt(args[++i], 10); }
  else if (args[i] === "--paragraphs" && args[i + 1]) { mode = "paragraphs"; count = parseInt(args[++i], 10); }
}

const pick = (n) => Array.from({ length: n }, () => WORDS[Math.floor(Math.random() * WORDS.length)]);
if (mode === "words") {
  console.log(pick(Math.max(1, count)).join(" "));
} else {
  const paras = [];
  for (let p = 0; p < Math.max(1, count); p++) {
    const words = pick(32);
    words[0] = words[0][0].toUpperCase() + words[0].slice(1);
    paras.push(words.join(" ") + ".");
  }
  console.log(paras.join("\n\n"));
}
