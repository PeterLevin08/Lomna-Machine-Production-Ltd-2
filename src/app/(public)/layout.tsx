import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { StructuredData } from "@/components/site/structured-data";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <StructuredData />
      <Navbar />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </>
  );
}
