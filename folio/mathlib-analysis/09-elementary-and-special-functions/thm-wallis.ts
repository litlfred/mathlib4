import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:wallis",
  "title": "The Wallis product",
  "uses": [],
  "lean": {
    "ref": "mathlib:Real.Wallis.tendsto_W_nhds_pi_div_two",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
