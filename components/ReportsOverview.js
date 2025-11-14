export default function ReportsOverview() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h3 className="font-semibold text-xl mb-4">Reports</h3>

      <div className="bg-white rounded-md border p-6 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <div className="text-sm text-gray-500">Total Invoice / Contract</div>
            <div className="h-48 w-full bg-gradient-to-b from-green-200 to-white rounded-md mt-4 flex items-end">
              <div className="text-xs text-gray-600 mb-4 ml-4"> (Chart placeholder - green area)</div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="bg-white border rounded-full px-3 py-1">Monthly</div>
            <div className="text-sm text-gray-500">Yearly</div>
            <div className="text-sm text-gray-500">Daily</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-md border p-6">
        <h4 className="font-medium mb-3">Collection / Invoice Reports</h4>
        <div className="flex gap-3 mb-4">
          <input type="date" className="border p-2 rounded-md"/>
          <input type="date" className="border p-2 rounded-md"/>
        </div>

        <div className="bg-blue-50 p-3 rounded-lg"> {/* table placeholder */} </div>
      </div>
    </div>
  );
}
