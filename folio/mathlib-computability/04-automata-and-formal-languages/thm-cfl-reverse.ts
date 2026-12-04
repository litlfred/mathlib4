import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cfl-reverse",
  "title": "Context-free languages are closed under reversal",
  "uses": [],
  "lean": {
    "ref": "mathlib:Language.IsContextFree.reverse",
    "validation": "external"
  },
  "proofs": [
    "prf:cfl-reverse"
  ],
  "tags": [
    "key-result"
  ]
});
