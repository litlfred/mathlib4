import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Integral extensions",
  label: "chap:09-integral-extensions",
  tabLabel: "9",
  sections: [
    section({"title": "Overview", "label": "sec:09-integral-extensions-overview", "blocks": ["09-integral-extensions-overview"]}),
    section({"title": "Integral elements and integral closure", "label": "sec:09-integral-extensions-integrality", "blocks": ["nar-integrality-1", "def-integral-element", "nar-integrality-2", "thm-integral-transitive", "prf-integral-transitive", "nar-integrality-3", "ex-gaussian-integers-integral", "nar-integrality-4", "thm-lying-over", "prf-lying-over", "nar-integrality-5", "guide-integrality"]}),
    section({"title": "Noether normalisation and the Nullstellensatz", "label": "sec:09-integral-extensions-nullstellensatz", "blocks": ["nar-nullstellensatz-1", "thm-noether-normalization", "prf-noether-normalization", "nar-nullstellensatz-2", "thm-nullstellensatz", "prf-nullstellensatz", "nar-nullstellensatz-3", "ex-nullstellensatz", "nar-nullstellensatz-4", "guide-nullstellensatz"]}),
    section({"title": "Modules", "label": "sec:09-integral-extensions-modules", "blocks": ["09-integral-extensions-modules"]}),
  ],
});
