import Link from 'next/link';

export default function Sidebar() {
  const items = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Client', href: '/' },
  { label: 'Invoice', href: '/invoice' },
  { label: 'Documents', href: '/documents' },
  { label: 'Employee', href: '/employee' },
  { label: 'Reports', href: '/reports' },
  { label: 'Referral Program', href: '/referral' },
  { label: 'Time Sheet', href: '/timesheet' },
  { label: 'Manage Client Sheet', href: '/manage-client' },
];


  return (
    <aside className="w-72 bg-white border-r border-gray-100 min-h-screen p-6">
      <div className="flex items-center gap-3 mb-6">
        <img src="/finlotax-logo.svg" alt="logo" className="h-8 w-auto" />
      </div>

      <nav className="space-y-2 text-gray-700">
        {items.map((it, i) => (
          <Link
            key={i}
            href={it.href}
            className={`block py-3 px-3 rounded-md hover:bg-gray-50 ${
              it.href === '/' ? 'bg-blue-50 font-medium' : ''
            }`}
          >
            {it.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
