import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Ringed spaces",
  label: "chap:04-ringed-spaces",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-ringed-spaces-overview", "blocks": ["04-ringed-spaces-overview"]}),
    section({"title": "Presheafed and sheafed spaces", "label": "sec:04-ringed-spaces-presheafed", "blocks": ["nar-presheafed-1", "thm-open-immersion-pullback", "prf-open-immersion-pullback", "nar-presheafed-2", "guide-presheafed"]}),
    section({"title": "Ringed spaces and basic open sets", "label": "sec:04-ringed-spaces-ringed", "blocks": ["nar-ringed-1", "thm-basic-open-unit", "prf-basic-open-unit", "nar-ringed-2", "thm-basic-open-mul", "prf-basic-open-mul", "nar-ringed-3", "ex-punctured-line", "nar-ringed-4", "guide-ringed"]}),
    section({"title": "Locally ringed spaces", "label": "sec:04-ringed-spaces-locally-ringed", "blocks": ["nar-locally-ringed-1", "def-locally-ringed-space", "nar-locally-ringed-2", "thm-stalk-local-hom", "prf-stalk-local-hom", "nar-locally-ringed-3", "thm-evaluation", "prf-evaluation", "nar-locally-ringed-4", "ex-smooth-functions", "nar-locally-ringed-5", "thm-lrs-colimits", "prf-lrs-colimits", "nar-locally-ringed-6", "guide-locally-ringed"]}),
    section({"title": "Modules", "label": "sec:04-ringed-spaces-modules", "blocks": ["04-ringed-spaces-modules"]}),
  ],
});
