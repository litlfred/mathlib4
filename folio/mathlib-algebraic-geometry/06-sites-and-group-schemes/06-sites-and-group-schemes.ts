import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Sites and group schemes",
  label: "chap:06-sites-and-group-schemes",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-sites-and-group-schemes-overview", "blocks": ["06-sites-and-group-schemes-overview"]}),
    section({"title": "Grothendieck topologies on schemes", "label": "sec:06-sites-and-group-schemes-sites", "blocks": ["nar-sites-1", "thm-fpqc-subcanonical", "prf-fpqc-subcanonical", "nar-sites-2", "thm-flat-effective-epi", "prf-flat-effective-epi", "nar-sites-3", "guide-sites"]}),
    section({"title": "Group schemes", "label": "sec:06-sites-and-group-schemes-groups", "blocks": ["nar-groups-1", "thm-hopf-spec", "prf-hopf-spec", "nar-groups-2", "ex-multiplicative-group", "nar-groups-3", "thm-group-commutative", "prf-group-commutative", "nar-groups-4", "thm-group-smooth", "prf-group-smooth", "nar-groups-5", "ex-mu-p", "nar-groups-6", "guide-groups"]}),
    section({"title": "Modules", "label": "sec:06-sites-and-group-schemes-modules", "blocks": ["06-sites-and-group-schemes-modules"]}),
  ],
});
