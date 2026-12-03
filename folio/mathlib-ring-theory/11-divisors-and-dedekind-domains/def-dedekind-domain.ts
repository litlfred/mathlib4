import { definition } from "../../schema/builders";

export default definition({
  "label": "def:dedekind-domain",
  "title": "Dedekind domain",
  "defines": [
    "dedekind-domain"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:IsDedekindDomain",
    "validation": "external"
  }
});
