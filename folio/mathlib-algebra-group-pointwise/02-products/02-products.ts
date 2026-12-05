import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Products of subsets",
  label: "chap:pw-products",
  tabLabel: "2",
  sections: [
    section({"title": "The monoid of subsets", "label": "sec:pw-products", "blocks": ["pw-prod-1", "def-pw-set-mul", "pw-prod-2", "def-pw-set-monoid", "pw-prod-3"]}),
    section({"title": "Units and quotients", "label": "sec:pw-units", "blocks": ["pw-units-1", "lem-pw-is-unit-iff", "prf-pw-is-unit-iff", "pw-units-2", "lem-pw-one-mem-div-iff", "prf-pw-one-mem-div-iff", "pw-units-3"]}),
  ],
});
