import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:egz",
  "title": "The Erdős–Ginzburg–Ziv theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:ZMod.erdos_ginzburg_ziv",
    "validation": "external"
  },
  "proofs": [
    "prf:egz"
  ],
  "tags": [
    "key-result"
  ]
});
