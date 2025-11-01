'use client'

import { useEffect, useState } from "react";

// async function getData() {
//     const res = await fetch('http://localhost:3000/api/market-data', {
//         cache: 'no-store'
//     });

//     return res.json();
// }

type SortState = {
    column: string;
    direction: 'asc' | 'desc';
};

export default function DashboardPage() {
    const [rows, setRows] = useState<any[]>([]);
    const [sort, setSort] = useState<SortState | null>(null);

    useEffect(() => {
        fetch('http://localhost:3000/api/market-data')
            .then(res => res.json())
            .then(data => setRows(data));
    }, [])

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold mb-4">Market Surveillance dashboard</h1>
            <p className="text-gray-600">Initial skeleton loaded.</p>

            <table className="min-w-full text-sm">
                <thead>
                    <tr className="border-b font-medium">
                        <th className="text-left py-2">Symbol</th>
                        <th className="text-left py-2">Price</th>
                        <th className="text-left py-2">Volume</th>
                        <th className="text-left py-2">Change</th>
                        <th className="text-left py-2">Sector</th>
                    </tr>
                </thead>
                <tbody>
                   {
                    rows.map((row: any) => (
                     <tr key={row.symbol} className="border-b hover:bg-accent">
                        <td className="py-2 text-foreground">{row.symbol}</td>
                        <td className="py-2 text-foreground">{row.price}</td>
                        <td className="py-2 text-foreground">{row.volume}</td>
                        <td className={`py-2 text-foreground ${row.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {row.change}%
                        </td>
                        <td className="py-2 text-foreground">{row.sector}</td>
                    </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}