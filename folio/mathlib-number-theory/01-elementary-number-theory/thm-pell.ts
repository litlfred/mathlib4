import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pell",
  "title": "Pell’s equation has a nontrivial solution",
  "uses": [],
  "lean": {
    "ref": "mathlib:Pell.exists_of_not_isSquare",
    "validation": "external"
  },
  "proofs": [
    "prf:pell"
  ],
  "tags": [
    "key-result"
  ]
});
