"use client";

export default function PersonalDetailsTab({ client }) {
  return (
    <div className="grid grid-cols-1 gap-4">
      <div className="text-lg font-semibold mb-2">Personal Details</div>
      <div className="bg-gray-50 p-6 rounded-lg">
        <div className="grid grid-cols-2 gap-y-3 gap-x-8 text-sm">
          <div className="font-medium text-gray-700">Name:</div>
          <div>{client.name}</div>

          <div className="font-medium text-gray-700">Phone:</div>
          <div>{client.phone}</div>

          <div className="font-medium text-gray-700">Email:</div>
          <div>{client.email}</div>

          <div className="font-medium text-gray-700">Branch Office:</div>
          <div>{client.branch}</div>

          <div className="font-medium text-gray-700">Manager:</div>
          <div>{client.manager}</div>

          <div className="font-medium text-gray-700">Employee:</div>
          <div>{client.employee}</div>

          <div className="font-medium text-gray-700">Address:</div>
          <div>{client.address}</div>
        </div>
      </div>
    </div>
  );
}
