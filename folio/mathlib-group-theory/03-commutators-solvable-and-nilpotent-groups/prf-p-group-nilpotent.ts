import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:p-group-nilpotent",
  "uses": [
    "thm:p-group-nilpotent"
  ],
  "lean": {
    "ref": "mathlib:IsPGroup.isNilpotent",
    "validation": "external"
  },
  "of": "thm:p-group-nilpotent"
});
