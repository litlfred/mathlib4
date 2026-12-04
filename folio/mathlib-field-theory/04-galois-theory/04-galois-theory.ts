import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Galois theory",
  label: "chap:04-galois-theory",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-galois-theory-overview", "blocks": ["04-galois-theory-overview"]}),
    section({"title": "Normal extensions and normal closures", "label": "sec:04-galois-theory-normal", "blocks": ["nar-normal-1", "guide-normal"]}),
    section({"title": "Galois extensions and the fundamental theorem", "label": "sec:04-galois-theory-galois", "blocks": ["nar-galois-1", "def-galois-extension", "nar-galois-2", "thm-galois-iff", "prf-galois-iff", "nar-galois-3", "thm-card-aut", "prf-card-aut", "nar-galois-4", "thm-fundamental-theorem", "prf-fundamental-theorem", "nar-galois-5", "ex-s3", "nar-galois-6", "thm-normal-basis", "prf-normal-basis", "nar-galois-7", "guide-galois"]}),
    section({"title": "Infinite Galois theory", "label": "sec:04-galois-theory-infinite", "blocks": ["nar-infinite-1", "thm-infinite-galois", "prf-infinite-galois", "nar-infinite-2", "guide-infinite"]}),
    section({"title": "Radicals and Kummer theory", "label": "sec:04-galois-theory-radicals", "blocks": ["nar-radicals-1", "thm-kummer", "prf-kummer", "nar-radicals-2", "ex-kummer", "nar-radicals-3", "thm-abel-ruffini", "prf-abel-ruffini", "nar-radicals-4", "ex-quintic", "nar-radicals-5", "guide-radicals"]}),
    section({"title": "Modules", "label": "sec:04-galois-theory-modules", "blocks": ["04-galois-theory-modules"]}),
  ],
});
