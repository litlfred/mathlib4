import { example } from "../../schema/builders";

export default example({
  "label": "ex:integers",
  "title": "Listing the integers",
  "interprets": "thm:nat-sum-nat",
  "uses": [
    "thm:nat-sum-nat"
  ]
});
