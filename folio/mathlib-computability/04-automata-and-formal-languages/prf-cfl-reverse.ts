import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:cfl-reverse",
  "uses": [
    "thm:cfl-reverse"
  ],
  "lean": {
    "ref": "mathlib:Language.IsContextFree.reverse",
    "validation": "external"
  },
  "of": "thm:cfl-reverse"
});
