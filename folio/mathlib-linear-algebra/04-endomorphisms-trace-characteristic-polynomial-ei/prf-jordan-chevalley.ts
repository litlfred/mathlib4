import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:jordan-chevalley",
  "uses": [
    "thm:jordan-chevalley"
  ],
  "lean": {
    "ref": "mathlib:Module.End.exists_isNilpotent_isSemisimple",
    "validation": "external"
  },
  "of": "thm:jordan-chevalley"
});
