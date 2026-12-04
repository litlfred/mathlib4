import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:compactly-generated",
  "uses": [
    "thm:compactly-generated"
  ],
  "lean": {
    "ref": "mathlib:CondensedSet.fullyFaithfulCompactlyGeneratedToCondensedSet",
    "validation": "external"
  },
  "of": "thm:compactly-generated"
});
