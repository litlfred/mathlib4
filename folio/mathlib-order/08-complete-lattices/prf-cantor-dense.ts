import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:cantor-dense",
  "uses": [
    "thm:cantor-dense"
  ],
  "lean": {
    "ref": "mathlib:Order.iso_of_countable_dense",
    "validation": "external"
  },
  "of": "thm:cantor-dense"
});
