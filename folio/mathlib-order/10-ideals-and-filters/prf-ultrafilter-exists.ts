import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ultrafilter-exists",
  "uses": [
    "thm:ultrafilter-exists"
  ],
  "lean": {
    "ref": "mathlib:Ultrafilter.exists_le",
    "validation": "external"
  },
  "of": "thm:ultrafilter-exists"
});
