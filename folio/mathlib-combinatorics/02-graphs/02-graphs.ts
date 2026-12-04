import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Graphs",
  label: "chap:02-graphs",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-graphs-overview", "blocks": ["02-graphs-overview"]}),
    section({"title": "Simple graphs and their constructions", "label": "sec:02-graphs-simple-graphs", "blocks": ["nar-simple-graphs-1", "def-simple-graph", "nar-simple-graphs-2", "thm-handshake", "prf-handshake", "nar-simple-graphs-3", "guide-simple-graphs"]}),
    section({"title": "Walks, connectivity and trees", "label": "sec:02-graphs-walks-connectivity", "blocks": ["nar-walks-connectivity-1", "thm-eulerian-degrees", "prf-eulerian-degrees", "nar-walks-connectivity-2", "ex-konigsberg", "nar-walks-connectivity-3", "thm-tree-edges", "prf-tree-edges", "nar-walks-connectivity-4", "guide-walks-connectivity"]}),
    section({"title": "Colourings, cliques and matchings", "label": "sec:02-graphs-colouring-matching", "blocks": ["nar-colouring-matching-1", "thm-bipartite-odd-cycle", "prf-bipartite-odd-cycle", "nar-colouring-matching-2", "ex-odd-cycle", "nar-colouring-matching-3", "thm-tutte", "prf-tutte", "nar-colouring-matching-4", "ex-petersen", "nar-colouring-matching-5", "guide-colouring-matching"]}),
    section({"title": "Extremal graph theory and regularity", "label": "sec:02-graphs-extremal", "blocks": ["nar-extremal-1", "thm-turan", "prf-turan", "nar-extremal-2", "ex-mantel", "nar-extremal-3", "thm-regularity", "prf-regularity", "nar-extremal-4", "thm-triangle-removal", "prf-triangle-removal", "nar-extremal-5", "guide-extremal"]}),
    section({"title": "Graph matrices and algebraic graph theory", "label": "sec:02-graphs-spectral", "blocks": ["nar-spectral-1", "thm-walk-count", "prf-walk-count", "nar-spectral-2", "ex-complete-graph-walks", "nar-spectral-3", "thm-laplacian-components", "prf-laplacian-components", "nar-spectral-4", "guide-spectral"]}),
    section({"title": "Quivers, directed graphs and multigraphs", "label": "sec:02-graphs-quivers", "blocks": ["nar-quivers-1", "guide-quivers"]}),
    section({"title": "Modules", "label": "sec:02-graphs-modules", "blocks": ["02-graphs-modules"]}),
  ],
});
