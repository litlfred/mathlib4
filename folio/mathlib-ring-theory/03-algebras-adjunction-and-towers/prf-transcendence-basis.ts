import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:transcendence-basis",
  "uses": [
    "thm:transcendence-basis"
  ],
  "lean": {
    "ref": "mathlib:exists_isTranscendenceBasis",
    "validation": "external"
  },
  "of": "thm:transcendence-basis"
});
