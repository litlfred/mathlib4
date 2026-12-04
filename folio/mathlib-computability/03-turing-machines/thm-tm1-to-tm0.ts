import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:tm1-to-tm0",
  "title": "Compiling structured machines to basic ones",
  "uses": [],
  "lean": {
    "ref": "mathlib:Turing.TM1to0.tr_eval",
    "validation": "external"
  },
  "proofs": [
    "prf:tm1-to-tm0"
  ],
  "tags": [
    "key-result"
  ]
});
