import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:double-dual",
  "uses": [
    "thm:double-dual"
  ],
  "lean": {
    "ref": "mathlib:Module.evalEquiv",
    "validation": "external"
  },
  "of": "thm:double-dual"
});
