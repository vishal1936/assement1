import Layout from '../components/Layout';
import ClientsTable from '../components/ClientsTable';

export default function Home() {
  return (
    <Layout>
      <div className="max-w-full">
        <div className="mb-6">
          <ClientsTable />
        </div>
      </div>
    </Layout>
  );
}
