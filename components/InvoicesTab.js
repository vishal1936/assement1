"use client";
export default function InvoicesTab({ invoices }) {
  return (
    <div>
      <div className="bg-gray-50 p-4 rounded-md mb-4">
        <table className="w-full">
          <thead className="bg-blue-50 text-sm text-gray-600">
            <tr>
              <th className="p-3 text-left">Invoice No.</th>
              <th className="p-3 text-left">Invoice Date</th>
              <th className="p-3 text-left">Billed By</th>
              <th className="p-3 text-left">Gross Total</th>
              <th className="p-3 text-left">Net Total</th>
              <th className="p-3 text-left">Amount Due</th>
              <th className="p-3 text-left">Last Updated</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv, idx) => (
              <tr key={idx} className={`${idx % 2 === 0 ? 'bg-green-50' : 'bg-orange-50'}`}>
                <td className="p-3">{inv.invoiceNo}</td>
                <td className="p-3">{inv.date}</td>
                <td className="p-3">{inv.billedBy}</td>
                <td className="p-3">{inv.grossTotal}</td>
                <td className="p-3">{inv.netTotal}</td>
                <td className="p-3">{inv.amountDue}</td>
                <td className="p-3">{inv.lastUpdated}</td>
                <td className="p-3 flex gap-3">
                  <button title="Print">🖨️</button>
                  <button title="Mail">✉️</button>
                  <button title="Pay">$</button>
                  <button title="Edit">✏️</button>
                  <button title="Delete">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end text-sm p-3 text-gray-500">Rows Per Page: 5 &nbsp; 1-5 of 1019</div>
      </div>
    </div>
  );
}
