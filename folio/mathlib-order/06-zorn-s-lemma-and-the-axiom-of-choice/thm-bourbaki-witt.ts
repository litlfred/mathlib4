import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:bourbaki-witt",
  "title": "The Bourbaki–Witt theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:ChainCompletePartialOrder.nonempty_fixedPoints_of_inflationary",
    "validation": "external"
  },
  "proofs": [
    "prf:bourbaki-witt"
  ],
  "tags": [
    "key-result"
  ]
});
