"use client";
import { useState } from 'react';
import PersonalDetailsTab from './PersonalDetailsTab';
import InvoicesTab from './InvoicesTab';
import DocumentsTab from './DocumentsTab';
import NotificationsTab from './NotificationsTab';

export default function ClientDetailTabs({ client }) {
  const tabs = ['Personal Details', 'Invoices', 'Documents', 'Signature', 'Notification'];
  const [active, setActive] = useState(0);

  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <div className="flex -mb-2">
        {tabs.map((t, i) => (
          <button
            key={t}
            onClick={() => setActive(i)}
            className={`px-6 py-3 rounded-t-xl ${active === i ? 'bg-white text-gray-900 font-semibold' : 'bg-gray-100 text-gray-600'}`}
            style={{ marginRight: 8 }}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="p-6 border border-t-0 border-gray-200 rounded-b-xl bg-white mt-2">
        {active === 0 && <PersonalDetailsTab client={client} />}
        {active === 1 && <InvoicesTab invoices={client.invoices} />}
        {active === 2 && <DocumentsTab documents={client.documents} />}
        {active === 3 && <div>Signature tab (placeholder)</div>}
        {active === 4 && <NotificationsTab notifications={client.notifications} />}
      </div>
    </div>
  );
}
