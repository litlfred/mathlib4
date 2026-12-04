import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:shapiro",
  "uses": [
    "thm:shapiro"
  ],
  "lean": {
    "ref": "mathlib:groupCohomology.coindIso",
    "validation": "external"
  },
  "of": "thm:shapiro"
});
