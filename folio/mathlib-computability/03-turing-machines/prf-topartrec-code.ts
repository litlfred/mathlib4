import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:topartrec-code",
  "uses": [
    "thm:topartrec-code"
  ],
  "lean": {
    "ref": "mathlib:Turing.ToPartrec.Code.exists_code",
    "validation": "external"
  },
  "of": "thm:topartrec-code"
});
