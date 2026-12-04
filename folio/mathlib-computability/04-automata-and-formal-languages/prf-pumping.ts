import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pumping",
  "uses": [
    "thm:pumping"
  ],
  "lean": {
    "ref": "mathlib:DFA.pumping_lemma",
    "validation": "external"
  },
  "of": "thm:pumping"
});
