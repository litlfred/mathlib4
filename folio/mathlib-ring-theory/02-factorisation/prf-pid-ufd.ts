import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pid-ufd",
  "uses": [
    "thm:pid-ufd"
  ],
  "lean": {
    "ref": "mathlib:PrincipalIdealRing.to_uniqueFactorizationMonoid",
    "validation": "external"
  },
  "of": "thm:pid-ufd"
});
