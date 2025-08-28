import AuthButtons from "@/components/AuthButtons";
import GeneratorForm from "@/components/GeneratorForm";

export default function Home() {
  return (
    <div className="min-h-screen p-6 sm:p-10">
      <header className="flex items-center justify-between max-w-4xl mx-auto">
        <h1 className="text-xl font-semibold">مولّد محتوى المنتجات</h1>
        <AuthButtons />
      </header>
      <main className="max-w-4xl mx-auto mt-8">
        <GeneratorForm />
      </main>
    </div>
  );
}
