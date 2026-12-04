import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Invariants, coinvariants, induction",
  label: "chap:03-invariants-coinvariants-induction",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-invariants-coinvariants-induction-overview", "blocks": ["03-invariants-coinvariants-induction-overview"]}),
    section({"title": "Invariants and coinvariants", "label": "sec:03-invariants-coinvariants-induction-invariants", "blocks": ["nar-invariants-1", "thm-average-projection", "nar-invariants-2", "ex-swap", "nar-invariants-3", "guide-invariants"]}),
    section({"title": "Induction and coinduction", "label": "sec:03-invariants-coinvariants-induction-induction", "blocks": ["nar-induction-1", "thm-frobenius", "nar-induction-2", "ex-induced-trivial", "nar-induction-3", "thm-coind-adjoint", "nar-induction-4", "thm-ind-coind", "nar-induction-5", "guide-induction"]}),
    section({"title": "Tannaka duality", "label": "sec:03-invariants-coinvariants-induction-tannaka", "blocks": ["nar-tannaka-1", "thm-tannaka", "nar-tannaka-2", "guide-tannaka"]}),
    section({"title": "Modules", "label": "sec:03-invariants-coinvariants-induction-modules", "blocks": ["03-invariants-coinvariants-induction-modules"]}),
  ],
});
