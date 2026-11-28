# Information Theory — narrative outline

> Linearised from the import graph of `Mathlib/InformationTheory` at revision `c3e54ab` by `lean-library-ingest`. 9 modules, 171 declarations (63 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. Hamming spaces

### 1.1 Hamming spaces

*Source:* `Mathlib.InformationTheory.Hamming` (419 lines; 27 definitions/instances, 52 results; Wrenna Robson)

- 1.1.1 The `Hamming` type synonym

## 2. Coding

### 2.1 Uniquely Decodable Codes

*Source:* `Mathlib.InformationTheory.Coding.UniquelyDecodable` (73 lines; 1 definitions/instances, 2 results; Elazar Gershuni)

### 2.2 Prefix-Free Codes

*Source:* `Mathlib.InformationTheory.Coding.PrefixFree` (89 lines; 1 definitions/instances, 4 results; Elazar Gershuni)

### 2.3 Kraft-McMillan Inequality

*Source:* `Mathlib.InformationTheory.Coding.KraftMcMillan` (170 lines; 1 definitions/instances, 6 results; Elazar Gershuni)

### 2.4 Kraft's Inequality

*Source:* `Mathlib.InformationTheory.Coding.Kraft` (78 lines; 0 definitions/instances, 4 results; Elazar Gershuni)

## 3. Kullback Leibler

### 3.1 The real function `fun x ↦ x * log x + 1 - x`

*Source:* `Mathlib.InformationTheory.KullbackLeibler.KLFun` (194 lines; 1 definitions/instances, 25 results; Rémy Degenne, Lorenzo Luccioli)

### 3.2 Kullback-Leibler divergence

*Source:* `Mathlib.InformationTheory.KullbackLeibler.Basic` (387 lines; 1 definitions/instances, 27 results; Rémy Degenne, Lorenzo Luccioli)

### 3.3 Chain rule for the Kullback-Leibler divergence

*Source:* `Mathlib.InformationTheory.KullbackLeibler.ChainRule` (236 lines; 0 definitions/instances, 6 results; Rémy Degenne, Lorenzo Luccioli)

- 3.3.1 Proof

### 3.4 Data processing inequality for the Kullback-Leibler divergence

*Source:* `Mathlib.InformationTheory.KullbackLeibler.DataProcessing` (196 lines; 0 definitions/instances, 13 results; Rémy Degenne, Lorenzo Luccioli)

