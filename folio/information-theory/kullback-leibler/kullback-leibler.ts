import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "The Kullback–Leibler divergence",
  label: "chap:kullback-leibler",
  tabLabel: "1",
  sections: [
    section({"title": "The function $x \\log x + 1 - x$", "label": "sec:kl-fun", "blocks": ["kl-purpose", "def-kl-fun", "nar-phi", "prop-kl-fun", "rem-kl-fun-choice"]}),
    section({"title": "The divergence", "label": "sec:kl-div", "blocks": ["nar-kl", "def-kl-div", "ex-kl-bernoulli", "ex-kl-singular", "prop-kl-as-f-div", "ex-kl-scaled", "thm-gibbs", "prf-gibbs", "rem-kl-values"]}),
    section({"title": "The chain rule", "label": "sec:chain-rule", "blocks": ["nar-chain", "thm-chain-rule", "prf-chain-rule", "rem-chain-rule-form"]}),
    section({"title": "The data processing inequality", "label": "sec:data-processing", "blocks": ["dpi-purpose", "thm-dpi", "prf-dpi", "nar-dpi-after"]}),
  ],
});
