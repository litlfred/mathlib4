import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Subrings, ideals and quotients",
  label: "chap:01-subrings-ideals-and-quotients",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-subrings-ideals-and-quotients-overview", "blocks": ["01-subrings-ideals-and-quotients-overview"]}),
    section({"title": "Ideals, primes and decomposition", "label": "sec:01-subrings-ideals-and-quotients-ideals", "blocks": ["nar-ideals-1", "def-ideal", "nar-ideals-2", "def-maximal-ideal", "nar-ideals-3", "def-prime-ideal", "nar-ideals-4", "thm-krull-maximal", "prf-krull-maximal", "nar-ideals-5", "thm-chinese-remainder", "prf-chinese-remainder", "nar-ideals-6", "ex-crt-integers", "nar-ideals-7", "thm-prime-avoidance", "prf-prime-avoidance", "nar-ideals-8", "thm-lasker", "prf-lasker", "nar-ideals-9", "ex-primary-decomposition", "nar-ideals-10", "guide-ideals"]}),
    section({"title": "Finiteness conditions", "label": "sec:01-subrings-ideals-and-quotients-finiteness", "blocks": ["nar-finiteness-1", "thm-nakayama", "prf-nakayama", "nar-finiteness-2", "thm-hopkins-levitzki", "prf-hopkins-levitzki", "nar-finiteness-3", "guide-finiteness"]}),
    section({"title": "The spectrum and properties of ring maps", "label": "sec:01-subrings-ideals-and-quotients-spectrum", "blocks": ["nar-spectrum-1", "guide-spectrum"]}),
    section({"title": "Simple and semisimple rings", "label": "sec:01-subrings-ideals-and-quotients-noncommutative", "blocks": ["nar-noncommutative-1", "thm-wedderburn-artin", "prf-wedderburn-artin", "nar-noncommutative-2", "thm-little-wedderburn", "prf-little-wedderburn", "nar-noncommutative-3", "guide-noncommutative"]}),
    section({"title": "Special rings and arithmetic invariants", "label": "sec:01-subrings-ideals-and-quotients-arithmetic", "blocks": ["nar-arithmetic-1", "guide-arithmetic"]}),
    section({"title": "Modules", "label": "sec:01-subrings-ideals-and-quotients-modules", "blocks": ["01-subrings-ideals-and-quotients-modules"]}),
  ],
});
