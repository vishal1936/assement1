"use client";

export default function NotificationsTab({ notifications }) {
  return (
    <div>
      <div className="bg-white rounded-md p-4 border">
        <div className="bg-blue-50 p-2 rounded-md text-sm text-gray-700 grid grid-cols-3">
          <div>Info</div>
          <div>Date</div>
          <div>Time</div>
        </div>

        <div>
          {notifications.map((n, idx) => (
            <div key={idx} className="grid grid-cols-3 items-center p-3 border-b text-sm text-gray-700">
              <div>{n.info}</div>
              <div>{n.date}</div>
              <div>{n.time}</div>
            </div>
          ))}
        </div>

        <div className="flex justify-end p-3 text-sm text-gray-500">Rows Per Page: 5 &nbsp; 1-5 of 1019</div>
      </div>
    </div>
  );
}
