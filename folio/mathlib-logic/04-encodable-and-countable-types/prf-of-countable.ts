import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:of-countable",
  "uses": [
    "thm:of-countable"
  ],
  "lean": {
    "ref": "mathlib:Encodable.ofCountable",
    "validation": "external"
  },
  "of": "thm:of-countable"
});
