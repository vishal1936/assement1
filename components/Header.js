export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100">
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-md hover:bg-gray-100">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" stroke="#222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <h2 className="text-lg font-semibold">Client</h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h11z" stroke="#c53030" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className="absolute -top-1 -right-1 bg-red-500 rounded-full w-2 h-2"></span>
        </div>
        <div className="flex items-center gap-3 bg-white px-3 py-1 rounded-md border border-gray-100">
          <img src="/avatar.svg" alt="avatar" className="w-9 h-9 rounded-full object-cover"/>
          <div className="text-sm">Rohit Kumar</div>
        </div>
      </div>
    </header>
  );
}
