import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Independence and laws of large numbers",
  label: "chap:02-independence-and-laws-of-large-numbers",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-independence-and-laws-of-large-numbers-overview", "blocks": ["02-independence-and-laws-of-large-numbers-overview"]}),
    section({"title": "Independence", "label": "sec:02-independence-and-laws-of-large-numbers-independence", "blocks": ["nar-independence-1", "def-independent", "nar-independence-2", "thm-zero-one", "prf-zero-one", "nar-independence-3", "thm-borel-cantelli-two", "nar-independence-4", "ex-infinite-heads", "nar-independence-5", "thm-indep-mul", "prf-indep-mul", "nar-independence-6", "guide-independence"]}),
    section({"title": "Moments and concentration", "label": "sec:02-independence-and-laws-of-large-numbers-moments", "blocks": ["nar-moments-1", "thm-variance-sum", "nar-moments-2", "thm-chebyshev", "prf-chebyshev", "nar-moments-3", "thm-strong-law", "prf-strong-law", "nar-moments-4", "ex-cauchy-averages", "nar-moments-5", "guide-moments"]}),
    section({"title": "Modules", "label": "sec:02-independence-and-laws-of-large-numbers-modules", "blocks": ["02-independence-and-laws-of-large-numbers-modules"]}),
  ],
});
