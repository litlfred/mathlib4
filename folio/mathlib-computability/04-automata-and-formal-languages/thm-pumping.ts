import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pumping",
  "title": "The pumping lemma",
  "uses": [
    "def:dfa"
  ],
  "lean": {
    "ref": "mathlib:DFA.pumping_lemma",
    "validation": "external"
  },
  "proofs": [
    "prf:pumping"
  ],
  "tags": [
    "key-result"
  ]
});
