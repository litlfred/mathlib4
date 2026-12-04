import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Spans, bases and linear independence",
  label: "chap:01-spans-bases-and-linear-independence",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-spans-bases-and-linear-independence-overview", "blocks": ["01-spans-bases-and-linear-independence-overview"]}),
    section({"title": "Spans, linear combinations and bases", "label": "sec:01-spans-bases-and-linear-independence-spans", "blocks": ["nar-spans-1", "def-span", "nar-spans-2", "def-linear-independence", "nar-spans-3", "def-basis", "nar-spans-4", "thm-free-of-division-ring", "prf-free-of-division-ring", "nar-spans-5", "ex-reals-over-rationals", "nar-spans-6", "guide-spans"]}),
    section({"title": "Rank, dimension and free modules", "label": "sec:01-spans-bases-and-linear-independence-dimension", "blocks": ["nar-dimension-1", "thm-independent-le-span", "prf-independent-le-span", "nar-dimension-2", "thm-invariance-of-dimension", "prf-invariance-of-dimension", "nar-dimension-3", "ex-commutative-ibn", "nar-dimension-4", "guide-dimension"]}),
    section({"title": "Quotients, isomorphisms and projections", "label": "sec:01-spans-bases-and-linear-independence-quotients", "blocks": ["nar-quotients-1", "thm-rank-nullity", "prf-rank-nullity", "nar-quotients-2", "ex-rank-nullity", "nar-quotients-3", "guide-quotients"]}),
    section({"title": "Modules", "label": "sec:01-spans-bases-and-linear-independence-modules", "blocks": ["01-spans-bases-and-linear-independence-modules"]}),
  ],
});
