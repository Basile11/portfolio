export const metadata = {
  title: "Contact — Lucas",
};

export default function ContactPage() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6">
      <h1 className="text-[11px] font-medium tracking-[0.2em] uppercase text-neutral-400 mb-8">
        Contact
      </h1>
      <a
        href="mailto:lucaswalson1@gmail.com"
        className="text-xl md:text-3xl lg:text-4xl font-semibold tracking-[0.1em] transition-opacity duration-300 hover:opacity-50"
      >
        lucaswalson1@gmail.com
      </a>
    </section>
  );
}
