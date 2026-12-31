"use client";

/** Donate / newsletter forms. They have no backend yet, so submitting does nothing. */
export default function StaticForm(props: React.ComponentProps<"form">) {
  return <form {...props} onSubmit={(event) => event.preventDefault()} />;
}
