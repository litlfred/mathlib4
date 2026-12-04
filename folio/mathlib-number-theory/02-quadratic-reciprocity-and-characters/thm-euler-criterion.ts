import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:euler-criterion",
  "title": "Euler’s criterion",
  "uses": [
    "def:legendre-symbol"
  ],
  "lean": {
    "ref": "mathlib:ZMod.euler_criterion",
    "validation": "external"
  },
  "proofs": [
    "prf:euler-criterion"
  ],
  "tags": [
    "key-result"
  ]
});
