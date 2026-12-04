import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:primitive-element",
  "uses": [
    "thm:primitive-element"
  ],
  "lean": {
    "ref": "mathlib:Field.exists_primitive_element",
    "validation": "external"
  },
  "of": "thm:primitive-element"
});
