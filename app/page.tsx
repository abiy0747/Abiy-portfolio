import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <Navbar />

      <section className="flex min-h-screen items-center justify-center">
        <h1 className="text-5xl font-semibold">Abiy</h1>
      </section>
    </main>
  );
}