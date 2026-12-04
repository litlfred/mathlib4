import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:alternating-simple",
  "uses": [
    "thm:alternating-simple"
  ],
  "lean": {
    "ref": "mathlib:alternatingGroup.isSimpleGroup",
    "validation": "external"
  },
  "of": "thm:alternating-simple"
});
