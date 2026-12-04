import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:many-one",
  "title": "Many-one reducibility",
  "uses": [
    "thm:halting"
  ],
  "lean": {
    "ref": "mathlib:computable_of_manyOneReducible",
    "validation": "external"
  },
  "proofs": [
    "prf:many-one"
  ],
  "tags": [
    "key-result"
  ]
});
