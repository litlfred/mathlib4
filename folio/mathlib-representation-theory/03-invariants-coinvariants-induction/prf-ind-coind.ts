import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ind-coind",
  "uses": [
    "thm:ind-coind"
  ],
  "lean": {
    "ref": "mathlib:Rep.indCoindIso",
    "validation": "external"
  },
  "of": "thm:ind-coind"
});
