import { example } from "../../schema/builders";

export default example({
  "label": "ex:totient",
  "title": "Euler’s totient by Möbius inversion",
  "interprets": "thm:moebius-inversion",
  "uses": [
    "thm:moebius-inversion"
  ]
});
