import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Natural numbers",
  label: "chap:05-natural-numbers",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-natural-numbers-overview", "blocks": ["05-natural-numbers-overview"]}),
    section({"title": "Primes and factorisation", "label": "sec:05-natural-numbers-primes", "blocks": ["nar-primes-1", "def-nat-prime", "nar-primes-2", "thm-euclid-lemma", "prf-euclid-lemma", "nar-primes-3", "thm-infinite-primes", "prf-infinite-primes", "nar-primes-4", "thm-unique-factorisation", "prf-unique-factorisation", "nar-primes-5", "thm-factorization", "prf-factorization", "nar-primes-6", "ex-factor-360", "nar-primes-7", "guide-primes"]}),
    section({"title": "Arithmetic and divisibility", "label": "sec:05-natural-numbers-arithmetic", "blocks": ["nar-arithmetic-1", "thm-chinese-remainder-nat", "prf-chinese-remainder-nat", "nar-arithmetic-2", "ex-sun-tzu", "nar-arithmetic-3", "guide-arithmetic"]}),
    section({"title": "Factorials, binomial coefficients and digits", "label": "sec:05-natural-numbers-combinatorial", "blocks": ["nar-combinatorial-1", "thm-binomial-theorem", "prf-binomial-theorem", "nar-combinatorial-2", "ex-pascal", "nar-combinatorial-3", "guide-combinatorial"]}),
    section({"title": "Variants of the natural numbers", "label": "sec:05-natural-numbers-variants", "blocks": ["nar-variants-1", "guide-variants"]}),
    section({"title": "Modules", "label": "sec:05-natural-numbers-modules", "blocks": ["05-natural-numbers-modules"]}),
  ],
});
