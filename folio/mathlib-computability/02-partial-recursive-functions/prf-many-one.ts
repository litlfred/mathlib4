import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:many-one",
  "uses": [
    "thm:many-one"
  ],
  "lean": {
    "ref": "mathlib:computable_of_manyOneReducible",
    "validation": "external"
  },
  "of": "thm:many-one"
});
