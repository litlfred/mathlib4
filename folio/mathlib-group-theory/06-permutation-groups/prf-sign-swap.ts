import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sign-swap",
  "uses": [
    "thm:sign-swap"
  ],
  "lean": {
    "ref": "mathlib:Equiv.Perm.sign_swap",
    "validation": "external"
  },
  "of": "thm:sign-swap"
});
