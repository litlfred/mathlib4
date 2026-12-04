import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:erdos-ko-rado",
  "uses": [
    "thm:erdos-ko-rado"
  ],
  "lean": {
    "ref": "mathlib:Finset.erdos_ko_rado",
    "validation": "external"
  },
  "of": "thm:erdos-ko-rado"
});
