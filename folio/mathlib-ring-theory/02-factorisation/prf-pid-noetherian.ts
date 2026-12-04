import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pid-noetherian",
  "uses": [
    "thm:pid-noetherian"
  ],
  "lean": {
    "ref": "mathlib:PrincipalIdealRing.isNoetherianRing",
    "validation": "external"
  },
  "of": "thm:pid-noetherian"
});
