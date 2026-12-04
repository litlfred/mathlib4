import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:hales-jewett",
  "title": "The Hales–Jewett theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:Combinatorics.Line.exists_mono_in_high_dimension",
    "validation": "external"
  },
  "proofs": [
    "prf:hales-jewett"
  ],
  "tags": [
    "key-result"
  ]
});
