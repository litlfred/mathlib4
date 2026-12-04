import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:grouplike-units",
  "uses": [
    "thm:grouplike-units"
  ],
  "lean": {
    "ref": "mathlib:IsGroupLikeElem.isUnit",
    "validation": "external"
  },
  "of": "thm:grouplike-units"
});
