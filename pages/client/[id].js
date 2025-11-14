"use client";

import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import clientsData from '../../data/clients.json';
import ClientDetailTabs from '../../components/ClientDetailTabs';

export default function ClientDetail() {
  const router = useRouter();
  const { id } = router.query;
  const client = clientsData.find(c => c.id === id) || clientsData[0];

  return (
    <Layout>
      <div className="max-w-6xl">
        <div className="mb-6">
          <div className="text-sm text-gray-500">Client &nbsp; &gt; &nbsp; <span className="font-semibold">{client.name}</span></div>
        </div>

        <ClientDetailTabs client={client} />
      </div>
    </Layout>
  );
}
