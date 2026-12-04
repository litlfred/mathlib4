import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:contractible",
  "uses": [
    "thm:contractible"
  ],
  "lean": {
    "ref": "mathlib:SimplyConnectedSpace.ofContractible",
    "validation": "external"
  },
  "of": "thm:contractible"
});
