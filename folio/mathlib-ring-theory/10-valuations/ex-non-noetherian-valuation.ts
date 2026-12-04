import { example } from "../../schema/builders";

export default example({
  "label": "ex:non-noetherian-valuation",
  "title": "A valuation ring that is not Noetherian",
  "interprets": "thm:valuation-ring-total",
  "uses": [
    "thm:valuation-ring-total"
  ]
});
