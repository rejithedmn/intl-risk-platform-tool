"use client";

import React, { useEffect, useState } from "react";
import { fetchMapping, updateMapping } from "../../lib/api";
import JsonEditor from "../../components/JsonEditor";

export default function Mapping() {
    const [data, setData] = useState<any>(null);

    useEffect(() => {
        fetchMapping().then((d) => {
            const parsed = JSON.parse(d.mappingFileString);
            setData(parsed);
        });
    }, []);

    const handleSubmit = async () => {
        const payload = {
            mappingFileString: JSON.stringify(data),
        };
        await updateMapping(payload);
        alert("Mapping updated!");
    };

    if (!data) return <div>Loading...</div>;

    return (
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Mapping File Editor</h2>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={handleSubmit}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-200"
                    >
                        Save Mapping
                    </button>
                </div>
            </div>
            <div className="rounded-xl border bg-card text-card-foreground shadow">
                <div className="p-6">
                    <JsonEditor value={data} onChange={setData} />
                </div>
            </div>
        </div>
    );
}
