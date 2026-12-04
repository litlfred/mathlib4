import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:countable-union",
  "title": "Countable unions of countable sets",
  "uses": [
    "def:set-countable"
  ],
  "lean": {
    "ref": "mathlib:Set.countable_iUnion",
    "validation": "external"
  },
  "proofs": [
    "prf:countable-union"
  ],
  "tags": [
    "key-result"
  ]
});
