import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:open-subgroup-closed",
  "uses": [
    "thm:open-subgroup-closed"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.isClosed_of_isOpen",
    "validation": "external"
  },
  "of": "thm:open-subgroup-closed"
});
