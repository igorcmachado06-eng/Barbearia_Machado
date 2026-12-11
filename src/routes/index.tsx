import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Bom dia" }, { name: "description", content: "Bom dia" }] }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <h1 className="text-5xl font-semibold text-foreground">bom dia</h1>
    </main>
  );
}
