import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Intervals",
  label: "chap:04-intervals",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-intervals-overview", "blocks": ["04-intervals-overview"]}),
    section({"title": "Intervals as sets", "label": "sec:04-intervals-set-intervals", "blocks": ["nar-set-intervals-1", "thm-icc-union", "prf-icc-union", "nar-set-intervals-2", "thm-ord-connected-inter", "prf-ord-connected-inter", "nar-set-intervals-3", "ex-intervals-reals", "nar-set-intervals-4", "guide-set-intervals"]}),
    section({"title": "Locally finite orders", "label": "sec:04-intervals-finite-intervals", "blocks": ["nar-finite-intervals-1", "thm-nat-card-icc", "prf-nat-card-icc", "nar-finite-intervals-2", "guide-finite-intervals"]}),
    section({"title": "Upper and lower sets", "label": "sec:04-intervals-upper-lower", "blocks": ["nar-upper-lower-1", "guide-upper-lower"]}),
    section({"title": "Modules", "label": "sec:04-intervals-modules", "blocks": ["04-intervals-modules"]}),
  ],
});
