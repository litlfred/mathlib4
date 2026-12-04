import { prose } from "../../schema/builders";

export default prose({
  "label": "prose:introduction",
  "title": "Introduction",
  "uses": [
    "prose:prologue",
    "thm:gibbs",
    "thm:chain-rule",
    "thm:dpi",
    "thm:kraft-mcmillan",
    "cor:kraft",
    "thm:prefix-free-ud",
    "prop:hamming-metric",
    "prop:hamming-norm",
    "rem:source-coding-bound"
  ]
});
