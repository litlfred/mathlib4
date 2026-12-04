A :defterm[rational number]{#rat} is a structure consisting of an integer numerator $\operatorname{num}$, a natural number denominator $\operatorname{den} \neq 0$, and a proof that $|\operatorname{num}|$ and $\operatorname{den}$ are coprime. Every fraction $a/b$ with $b \neq 0$ is normalised to this form by dividing by $\gcd(a, b)$ and moving the sign to the numerator.

*Lean:* `Rat`.
