"use client";

export default function DocumentsTab({ documents }) {
  return (
    <div>
      <div className="flex gap-4 mb-4">
        <button className="py-2 px-4 bg-white border rounded-full">Sent</button>
        <button className="py-2 px-4 bg-white border rounded-full">Received</button>
        <button className="py-2 px-4 bg-white border rounded-full">Office Purpose</button>
      </div>

      <div className="bg-white rounded-md border">
        <table className="w-full">
          <thead className="bg-blue-50">
            <tr className="text-left text-sm text-gray-600">
              <th className="p-3">Document</th>
              <th className="p-3">Date</th>
              <th className="p-3">Upload Date</th>
              <th className="p-3">File Type</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((d, idx) => (
              <tr key={idx} className="border-b">
                <td className="p-3">{d.name}</td>
                <td className="p-3">{d.date}</td>
                <td className="p-3">{d.date}</td>
                <td className="p-3">{d.type}</td>
                <td className="p-3">⬇️</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end p-3 text-sm text-gray-500">Rows Per Page: 5 &nbsp; 1-5 of 1019</div>
      </div>
    </div>
  );
}
