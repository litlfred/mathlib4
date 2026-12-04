import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:prime-simple",
  "uses": [
    "thm:prime-simple"
  ],
  "lean": {
    "ref": "mathlib:isSimpleGroup_of_prime_card",
    "validation": "external"
  },
  "of": "thm:prime-simple"
});
