import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:reflection-odd",
  "title": "Reflections have odd length",
  "uses": [
    "thm:length-parity"
  ],
  "lean": {
    "ref": "mathlib:CoxeterSystem.IsReflection.odd_length",
    "validation": "external"
  },
  "proofs": [
    "prf:reflection-odd"
  ],
  "tags": [
    "key-result"
  ]
});
