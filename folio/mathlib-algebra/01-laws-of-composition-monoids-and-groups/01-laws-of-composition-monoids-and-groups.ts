import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Laws of composition, monoids and groups",
  label: "chap:01-laws-of-composition-monoids-and-groups",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-laws-of-composition-monoids-and-groups-overview", "blocks": ["01-laws-of-composition-monoids-and-groups-overview"]}),
    section({"title": "The algebraic hierarchy: semigroups to groups", "label": "sec:01-laws-of-composition-monoids-and-groups-hier", "blocks": ["nar-hier-1", "def-monoid", "nar-hier-2", "def-group", "nar-hier-3", "def-commutative-group", "nar-hier-4", "def-monoid-hom", "nar-hier-5", "thm-mul-inv-rev", "prf-mul-inv-rev", "nar-hier-6", "ex-inverse-order", "nar-hier-7", "thm-mul-left-cancel", "prf-mul-left-cancel", "nar-hier-8", "ex-monoid-no-cancel", "nar-hier-9", "guide-hier"]}),
    section({"title": "Submonoids, subgroups and their lattices", "label": "sec:01-laws-of-composition-monoids-and-groups-sub", "blocks": ["guide-sub"]}),
    section({"title": "Divisibility, primes and gcd monoids", "label": "sec:01-laws-of-composition-monoids-and-groups-div", "blocks": ["guide-div"]}),
    section({"title": "Free and presented monoids and groups", "label": "sec:01-laws-of-composition-monoids-and-groups-free", "blocks": ["guide-free"]}),
    section({"title": "Torsors and translation-equivariant maps", "label": "sec:01-laws-of-composition-monoids-and-groups-torsor", "blocks": ["guide-torsor"]}),
    section({"title": "Tropical semirings, quandles and symmetrisation", "label": "sec:01-laws-of-composition-monoids-and-groups-exotic", "blocks": ["guide-exotic"]}),
    section({"title": "Modules", "label": "sec:01-laws-of-composition-monoids-and-groups-modules", "blocks": ["01-laws-of-composition-monoids-and-groups-modules"]}),
  ],
});
