import { proposition } from "../../schema/builders";

export default proposition({
  "label": "prop:kl-as-f-div",
  "title": "The divergence is an f-divergence",
  "uses": [
    "def:kl-div",
    "prop:kl-fun"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.integral_klFun_rnDeriv",
    "validation": "external"
  }
});
