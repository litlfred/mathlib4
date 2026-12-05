import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Finiteness and size",
  label: "chap:pw-size",
  tabLabel: "4",
  sections: [
    section({"title": "Finiteness", "label": "sec:pw-finite", "blocks": ["pw-size-1", "lem-pw-finite-mul", "prf-pw-finite-mul", "pw-size-2"]}),
    section({"title": "Size of a product", "label": "sec:pw-card", "blocks": ["pw-size-2b", "thm-pw-card-mul-le", "prf-pw-card-mul-le", "pw-size-3", "lem-pw-card-le-card-mul-left", "prf-pw-card-le-card-mul-left", "pw-size-4"]}),
  ],
});
