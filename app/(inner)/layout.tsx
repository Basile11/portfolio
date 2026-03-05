import Navbar from "@/components/Navbar";

export default function InnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <footer className="border-t border-neutral-100 py-8">
        <p className="text-center text-[10px] tracking-[0.2em] text-neutral-300 uppercase">
          All rights reserved © Lucas Walson 2025
        </p>
      </footer>
    </>
  );
}
