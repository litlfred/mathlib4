import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:dedekind-invertible",
  "uses": [
    "thm:dedekind-invertible"
  ],
  "lean": {
    "ref": "mathlib:isDedekindDomain_iff_isDedekindDomainInv",
    "validation": "external"
  },
  "of": "thm:dedekind-invertible"
});
