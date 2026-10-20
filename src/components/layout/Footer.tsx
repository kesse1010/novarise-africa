export default function Footer() {
  return (
    <footer className="bg-[#0F0F0F] pt-16 pb-8 text-[#C9C4B7]">
      <div className="mx-auto max-w-wrap px-6">
        <div className="font-display text-xl text-ivory">NOVARISE AFRICA</div>
        <p className="mt-2 text-sm text-[#8F8A7C]">Empowering Excellence. Inspiring Africa.</p>
        <div className="mt-8 pt-6 border-t border-white/10 text-xs text-[#7A7568]">
          Copyright © {new Date().getFullYear()} NovaRise Africa
        </div>
      </div>
    </footer>
  );
}