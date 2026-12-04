import { example } from "../../schema/builders";

export default example({
  "label": "ex:doubling-cube",
  "title": "Doubling the cube is impossible",
  "interprets": "thm:adjoin-finrank",
  "uses": [
    "thm:adjoin-finrank"
  ]
});
