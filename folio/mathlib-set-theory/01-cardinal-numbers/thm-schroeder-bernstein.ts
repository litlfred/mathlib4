import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:schroeder-bernstein",
  "title": "The Schröder–Bernstein theorem",
  "uses": [
    "def:cardinal"
  ],
  "lean": {
    "ref": "mathlib:Function.Embedding.schroeder_bernstein",
    "validation": "external"
  },
  "proofs": [
    "prf:schroeder-bernstein"
  ],
  "tags": [
    "key-result"
  ]
});
