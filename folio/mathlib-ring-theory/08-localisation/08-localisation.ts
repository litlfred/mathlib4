import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Localisation",
  label: "chap:08-localisation",
  tabLabel: "8",
  sections: [
    section({"title": "Overview", "label": "sec:08-localisation-overview", "blocks": ["08-localisation-overview"]}),
    section({"title": "Localisation", "label": "sec:08-localisation-localisation", "blocks": ["nar-localisation-1", "def-localization", "nar-localisation-2", "thm-localization-universal", "prf-localization-universal", "nar-localisation-3", "thm-primes-of-localization", "prf-primes-of-localization", "nar-localisation-4", "ex-z-localizations", "nar-localisation-5", "guide-localisation"]}),
    section({"title": "Local rings", "label": "sec:08-localisation-local-rings", "blocks": ["nar-local-rings-1", "guide-local-rings"]}),
    section({"title": "Local properties", "label": "sec:08-localisation-local-properties", "blocks": ["nar-local-properties-1", "thm-local-zero", "prf-local-zero", "nar-local-properties-2", "guide-local-properties"]}),
    section({"title": "Modules", "label": "sec:08-localisation-modules", "blocks": ["08-localisation-modules"]}),
  ],
});
