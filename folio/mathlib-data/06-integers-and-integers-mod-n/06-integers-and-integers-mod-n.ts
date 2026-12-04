import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Integers and integers mod n",
  label: "chap:06-integers-and-integers-mod-n",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-integers-and-integers-mod-n-overview", "blocks": ["06-integers-and-integers-mod-n-overview"]}),
    section({"title": "The integers", "label": "sec:06-integers-and-integers-mod-n-integers", "blocks": ["nar-integers-1", "thm-bezout", "prf-bezout", "nar-integers-2", "ex-bezout-240-46", "nar-integers-3", "guide-integers"]}),
    section({"title": "The integers modulo n", "label": "sec:06-integers-and-integers-mod-n-residues", "blocks": ["nar-residues-1", "def-zmod", "nar-residues-2", "thm-zmod-card", "prf-zmod-card", "nar-residues-3", "thm-zmod-zero-iff", "prf-zmod-zero-iff", "nar-residues-4", "thm-chinese-remainder-zmod", "prf-chinese-remainder-zmod", "nar-residues-5", "thm-fermat-little", "prf-fermat-little", "nar-residues-6", "ex-z-mod-7", "nar-residues-7", "thm-wilson", "prf-wilson", "nar-residues-8", "guide-residues"]}),
    section({"title": "Modules", "label": "sec:06-integers-and-integers-mod-n-modules", "blocks": ["06-integers-and-integers-mod-n-modules"]}),
  ],
});
