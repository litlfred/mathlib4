Two lists are :defterm[permutations]{#list-perm} of each other, written $l_1 \sim l_2$, if one is obtained from the other by repeatedly swapping adjacent entries. The relation is defined inductively by the rules $[] \sim []$, $l_1 \sim l_2 \Rightarrow a :: l_1 \sim a :: l_2$, the swap $a :: b :: l \sim b :: a :: l$, and transitivity.

*Lean:* `List.Perm`.
