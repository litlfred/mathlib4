import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Localisation of monoids",
  label: "chap:11-localisation-of-monoids",
  tabLabel: "11",
  sections: [
    section({"title": "Overview", "label": "sec:11-localisation-of-monoids-overview", "blocks": ["11-localisation-of-monoids-overview"]}),
    section({"title": "Localisation of commutative monoids", "label": "sec:11-localisation-of-monoids-localisation", "blocks": ["nar-localisation-1", "thm-localization-eq", "nar-localisation-2", "ex-collapse", "nar-localisation-3", "thm-grothendieck-injective", "nar-localisation-4", "ex-integers", "nar-localisation-5", "guide-localisation"]}),
    section({"title": "Ore localisation", "label": "sec:11-localisation-of-monoids-ore", "blocks": ["nar-ore-1", "guide-ore"]}),
    section({"title": "Modules", "label": "sec:11-localisation-of-monoids-modules", "blocks": ["11-localisation-of-monoids-modules"]}),
  ],
});
