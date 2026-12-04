import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Elementary number theory",
  label: "chap:01-elementary-number-theory",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-elementary-number-theory-overview", "blocks": ["01-elementary-number-theory-overview"]}),
    section({"title": "Congruences, primes and primality", "label": "sec:01-elementary-number-theory-congruences", "blocks": ["nar-congruences-1", "thm-fermat-little", "prf-fermat-little", "nar-congruences-2", "thm-wilson", "prf-wilson", "nar-congruences-3", "ex-wilson-small", "nar-congruences-4", "def-legendre-symbol", "nar-congruences-5", "thm-lucas-lehmer", "prf-lucas-lehmer", "nar-congruences-6", "ex-mersenne", "nar-congruences-7", "thm-bertrand", "prf-bertrand", "nar-congruences-8", "thm-primes-one-mod-n", "prf-primes-one-mod-n", "nar-congruences-9", "guide-congruences"]}),
    section({"title": "Diophantine equations", "label": "sec:01-elementary-number-theory-diophantine", "blocks": ["nar-diophantine-1", "thm-two-squares", "prf-two-squares", "nar-diophantine-2", "ex-two-squares", "nar-diophantine-3", "thm-four-squares", "prf-four-squares", "nar-diophantine-4", "thm-pythagorean", "prf-pythagorean", "nar-diophantine-5", "thm-pell", "prf-pell", "nar-diophantine-6", "ex-pell-two", "nar-diophantine-7", "thm-flt-four", "prf-flt-four", "nar-diophantine-8", "thm-flt-three", "prf-flt-three", "nar-diophantine-9", "guide-diophantine"]}),
    section({"title": "Bernoulli numbers and harmonic numbers", "label": "sec:01-elementary-number-theory-special-numbers", "blocks": ["nar-special-numbers-1", "guide-special-numbers"]}),
    section({"title": "Modules", "label": "sec:01-elementary-number-theory-modules", "blocks": ["01-elementary-number-theory-modules"]}),
  ],
});
