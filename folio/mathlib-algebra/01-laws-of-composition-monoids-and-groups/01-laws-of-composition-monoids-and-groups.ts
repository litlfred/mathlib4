import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Laws of composition, monoids and groups",
  label: "chap:01-laws-of-composition-monoids-and-groups",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-laws-of-composition-monoids-and-groups-overview", "blocks": ["01-laws-of-composition-monoids-and-groups-overview"]}),
    section({"title": "Definitions", "label": "sec:01-laws-of-composition-monoids-and-groups-definitions", "blocks": ["def-monoid", "def-group", "def-commutative-group", "def-monoid-hom"]}),
    section({"title": "Modules", "label": "sec:01-laws-of-composition-monoids-and-groups-modules", "blocks": ["01-laws-of-composition-monoids-and-groups-modules"]}),
  ],
});
