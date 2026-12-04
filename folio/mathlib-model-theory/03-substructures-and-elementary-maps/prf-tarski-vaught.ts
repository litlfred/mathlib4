import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:tarski-vaught",
  "uses": [
    "thm:tarski-vaught"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.Substructure.isElementary_of_exists",
    "validation": "external"
  },
  "of": "thm:tarski-vaught"
});
