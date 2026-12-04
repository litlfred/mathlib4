import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:erdos-ko-rado",
  "title": "The Erdős–Ko–Rado theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:Finset.erdos_ko_rado",
    "validation": "external"
  },
  "proofs": [
    "prf:erdos-ko-rado"
  ],
  "tags": [
    "key-result"
  ]
});
