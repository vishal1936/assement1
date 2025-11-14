import Link from 'next/link';
import clientsData from '../data/clients.json';

export default function ClientsTable() {
  const clients = clientsData;

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Clients</h3>
        <button className="bg-white border border-blue-500 text-blue-600 px-3 py-1 rounded-md">
          + Create Client
        </button>
      </div>

      <div className="bg-white rounded-lg overflow-hidden">
        <table className="w-full table-auto">
          <thead className="bg-blue-50">
            <tr className="text-left text-sm text-gray-600">
              <th className="p-4 w-12">S.No</th>
              <th className="p-4">Client Name</th>
              <th className="p-4">Branch Office</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Manager</th>
              <th className="p-4">Employee</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {clients.map((c, idx) => (
              <tr key={c.id} className="border-b hover:bg-gray-50">
                <td className="p-4">{idx + 1}.</td>

                <td className="p-4">
                  <div className="font-medium">
                    {c.name}{' '}
                    <span className="inline-block ml-2 w-2 h-2 bg-green-400 rounded-full"></span>
                  </div>
                  <div className="text-xs text-gray-500">{c.email}</div>
                </td>

                <td className="p-4">{c.branch}</td>
                <td className="p-4">{c.phone}</td>
                <td className="p-4">{c.manager}</td>
                <td className="p-4">{c.employee}</td>

                <td className="p-4">
                  <div className="flex gap-3">
                    <Link href={`/client/${c.id}`} className="text-blue-600">
                      ✏️
                    </Link>
                    <button className="text-yellow-600">📄</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end items-center p-4 text-sm text-gray-500">
          Rows Per Page: 5 &nbsp; 1-5 of {clients.length * 500}
        </div>
      </div>
    </div>
  );
}
