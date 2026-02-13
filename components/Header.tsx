export default function Header() {
  return (
    <header className="w-full border-b border-gray-200 bg-linear-to-r from-indigo-50/70 via-white to-indigo-50/70 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-8 lg:px-12">

        <div className="flex items-center gap-3 cursor-pointer group">
          <img
            src="/logo.png"
            alt="BondSync Logo"
            className="w-9 h-9 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="text-xl font-bold tracking-tight text-gray-900 group-hover:text-indigo-600 transition-colors duration-300">
            BondSync
          </span>
        </div>

      </div>
    </header>


  );
}
