A :defterm[possibly infinite sequence]{#seq} of elements of $\alpha$ is a stream of optional values $\mathbb N \to \operatorname{Option} \alpha$ with the property that once an entry is absent all later entries are absent. It contains the :refterm[finite]{#set-finite} lists and the infinite streams, and is the coinductive counterpart of lists.

*Lean:* `Stream'.Seq`.
