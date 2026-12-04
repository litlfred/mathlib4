import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Light condensed sets",
  label: "chap:03-light-condensed-sets",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-light-condensed-sets-overview", "blocks": ["03-light-condensed-sets-overview"]}),
    section({"title": "Light condensed objects", "label": "sec:03-light-condensed-sets-light-basics", "blocks": ["nar-light-basics-1", "guide-light-basics"]}),
    section({"title": "Light condensed sets and sequential spaces", "label": "sec:03-light-condensed-sets-light-spaces", "blocks": ["nar-light-spaces-1", "ex-convergent-sequence", "nar-light-spaces-2", "thm-sequential", "prf-sequential", "nar-light-spaces-3", "guide-light-spaces"]}),
    section({"title": "Light condensed modules", "label": "sec:03-light-condensed-sets-light-modules", "blocks": ["nar-light-modules-1", "thm-light-epi", "prf-light-epi", "nar-light-modules-2", "thm-sequence-projective", "prf-sequence-projective", "nar-light-modules-3", "guide-light-modules"]}),
    section({"title": "Modules", "label": "sec:03-light-condensed-sets-modules", "blocks": ["03-light-condensed-sets-modules"]}),
  ],
});
