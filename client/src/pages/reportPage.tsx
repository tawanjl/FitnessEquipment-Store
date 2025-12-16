import { useEffect, useState } from "react";

export default function ReportsPage() {
  const [reports, setReports] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:4000/contact")
      .then(res => res.json())
      .then(setReports);
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow">
      <h1 className="text-2xl font-semibold mb-4">รายงานจากลูกค้า</h1>
      {reports.length === 0 ? (
        <p className="text-gray-500">ยังไม่มีรายงาน</p>
      ) : (
        <ul className="space-y-3">
          {reports.map(r => (
            <li key={r.id} className="border p-3 rounded">
              <p className="font-semibold">{r.name} ({r.email})</p>
              <p className="text-gray-700">{r.message}</p>
              <p className="text-sm text-gray-400">{new Date(r.createdAt).toLocaleString()}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
