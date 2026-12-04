import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:binomial-theorem",
  "uses": [
    "thm:binomial-theorem"
  ],
  "lean": {
    "ref": "mathlib:add_pow",
    "validation": "external"
  },
  "of": "thm:binomial-theorem"
});
