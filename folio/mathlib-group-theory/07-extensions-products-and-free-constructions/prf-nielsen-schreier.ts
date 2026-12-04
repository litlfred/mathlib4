import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:nielsen-schreier",
  "uses": [
    "thm:nielsen-schreier"
  ],
  "lean": {
    "ref": "mathlib:subgroupIsFreeOfIsFree",
    "validation": "external"
  },
  "of": "thm:nielsen-schreier"
});
