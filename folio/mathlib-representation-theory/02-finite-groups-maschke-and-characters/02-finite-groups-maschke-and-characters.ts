import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Finite groups: Maschke and characters",
  label: "chap:02-finite-groups-maschke-and-characters",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-finite-groups-maschke-and-characters-overview", "blocks": ["02-finite-groups-maschke-and-characters-overview"]}),
    section({"title": "Maschke’s theorem", "label": "sec:02-finite-groups-maschke-and-characters-maschke", "blocks": ["nar-maschke-1", "thm-maschke", "nar-maschke-2", "ex-maschke-fails", "nar-maschke-3", "guide-maschke"]}),
    section({"title": "Characters and orthogonality", "label": "sec:02-finite-groups-maschke-and-characters-characters", "blocks": ["nar-characters-1", "thm-average-char", "nar-characters-2", "thm-char-inner", "nar-characters-3", "thm-orthonormal", "nar-characters-4", "ex-s3-table", "nar-characters-5", "thm-norm-one", "nar-characters-6", "ex-permutation", "nar-characters-7", "thm-char-integral", "nar-characters-8", "guide-characters"]}),
    section({"title": "Modules", "label": "sec:02-finite-groups-maschke-and-characters-modules", "blocks": ["02-finite-groups-maschke-and-characters-modules"]}),
  ],
});
