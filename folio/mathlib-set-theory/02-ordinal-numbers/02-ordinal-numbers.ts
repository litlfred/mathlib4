import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Ordinal numbers",
  label: "chap:02-ordinal-numbers",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-ordinal-numbers-overview", "blocks": ["02-ordinal-numbers-overview"]}),
    section({"title": "Ordinals and their arithmetic", "label": "sec:02-ordinal-numbers-ordinals", "blocks": ["nar-ordinals-1", "def-ordinal", "nar-ordinals-2", "thm-burali-forti", "prf-burali-forti", "nar-ordinals-3", "thm-ordinal-division", "prf-ordinal-division", "nar-ordinals-4", "ex-noncommutative", "nar-ordinals-5", "guide-ordinals"]}),
    section({"title": "Normal forms and ordinal notations", "label": "sec:02-ordinal-numbers-normal-forms", "blocks": ["nar-normal-forms-1", "thm-cantor-normal-form", "prf-cantor-normal-form", "nar-normal-forms-2", "guide-normal-forms"]}),
    section({"title": "Normal functions, fixed points and the Veblen hierarchy", "label": "sec:02-ordinal-numbers-fixed-points", "blocks": ["nar-fixed-points-1", "thm-normal-fixed-point", "prf-normal-fixed-point", "nar-fixed-points-2", "ex-epsilon-zero", "nar-fixed-points-3", "guide-fixed-points"]}),
    section({"title": "Modules", "label": "sec:02-ordinal-numbers-modules", "blocks": ["02-ordinal-numbers-modules"]}),
  ],
});
