import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Sets",
  label: "chap:01-sets",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-sets-overview", "blocks": ["01-sets-overview"]}),
    section({"title": "Sets and their algebra", "label": "sec:01-sets-sets", "blocks": ["nar-sets-1", "def-set", "nar-sets-2", "thm-cantor", "prf-cantor", "nar-sets-3", "ex-power-set-of-nat", "nar-sets-4", "guide-sets"]}),
    section({"title": "Finite and countable sets", "label": "sec:01-sets-size", "blocks": ["nar-size-1", "def-set-finite", "nar-size-2", "thm-finite-induction", "prf-finite-induction", "nar-size-3", "def-set-countable", "nar-size-4", "thm-countable-union", "prf-countable-union", "nar-size-5", "ex-rationals-countable", "nar-size-6", "thm-encard-union", "prf-encard-union", "nar-size-7", "guide-size"]}),
    section({"title": "Relations and quotients", "label": "sec:01-sets-quotients", "blocks": ["nar-quotients-1", "thm-first-isomorphism", "prf-first-isomorphism", "nar-quotients-2", "ex-parity-kernel", "nar-quotients-3", "guide-quotients"]}),
    section({"title": "Type constructors", "label": "sec:01-sets-types", "blocks": ["nar-types-1", "guide-types"]}),
    section({"title": "Function-like and set-like structures", "label": "sec:01-sets-funlike", "blocks": ["nar-funlike-1", "guide-funlike"]}),
    section({"title": "Modules", "label": "sec:01-sets-modules", "blocks": ["01-sets-modules"]}),
  ],
});
