import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:egorov",
  "title": "Egorov's theorem",
  "uses": [
    "def:measure"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.tendstoUniformlyOn_of_ae_tendsto",
    "validation": "external"
  },
  "proofs": [
    "prf:egorov"
  ]
});
