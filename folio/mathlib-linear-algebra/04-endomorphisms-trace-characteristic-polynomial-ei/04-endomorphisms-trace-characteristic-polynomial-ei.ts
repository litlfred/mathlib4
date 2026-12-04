import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Endomorphisms: trace, characteristic polynomial, eigenspaces",
  label: "chap:04-endomorphisms-trace-characteristic-polynomial-ei",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-endomorphisms-trace-characteristic-polynomial-ei-overview", "blocks": ["04-endomorphisms-trace-characteristic-polynomial-ei-overview"]}),
    section({"title": "Eigenvalues, eigenspaces and the characteristic polynomial", "label": "sec:04-endomorphisms-trace-characteristic-polynomial-ei-eigen", "blocks": ["nar-eigen-1", "def-char-poly", "nar-eigen-2", "thm-trace-comm", "prf-trace-comm", "nar-eigen-3", "thm-eigenvalue-root", "prf-eigenvalue-root", "nar-eigen-4", "thm-cayley-hamilton", "prf-cayley-hamilton", "nar-eigen-5", "ex-cayley-hamilton", "nar-eigen-6", "thm-eigenvalue-exists", "prf-eigenvalue-exists", "nar-eigen-7", "ex-rotation", "nar-eigen-8", "guide-eigen"]}),
    section({"title": "Semisimple endomorphisms and the Jordan–Chevalley decomposition", "label": "sec:04-endomorphisms-trace-characteristic-polynomial-ei-semisimple", "blocks": ["nar-semisimple-1", "thm-jordan-chevalley", "prf-jordan-chevalley", "nar-semisimple-2", "ex-jordan", "nar-semisimple-3", "guide-semisimple"]}),
    section({"title": "Modules", "label": "sec:04-endomorphisms-trace-characteristic-polynomial-ei-modules", "blocks": ["04-endomorphisms-trace-characteristic-polynomial-ei-modules"]}),
  ],
});
