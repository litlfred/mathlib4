import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ordinal-division",
  "uses": [
    "thm:ordinal-division"
  ],
  "lean": {
    "ref": "mathlib:Ordinal.div_add_mod",
    "validation": "external"
  },
  "of": "thm:ordinal-division"
});
