"use client";

import React, { useEffect, useState } from "react";
import { fetchPolicies, updatePolicies } from "../../lib/api";
import RuleBuilder from "../../components/RuleBuilder";
import PolicyList from "../../components/PolicyList";
import MetricsDashboard from "../../components/MetricsDashboard";

export default function Policy() {
    const [policies, setPolicies] = useState<any[]>([]);
    const [rules, setRules] = useState<any[]>([]);
    const [policyName, setPolicyName] = useState("");

    useEffect(() => {
        fetchPolicies().then((p) => setPolicies(p));
    }, []);

    const addRule = (r: any) => setRules([...rules, r]);

    const createPolicy = async () => {
        const newPolicy = { name: policyName, rules };
        const updated = [...policies, newPolicy];
        await updatePolicies(updated);
        setPolicies(updated);
        setPolicyName("");
        setRules([]);
    };

    return (
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Policy Engine</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4 space-y-4">
                    <div className="rounded-xl border bg-card text-card-foreground shadow">
                        <div className="flex flex-col space-y-1.5 p-6">
                            <h3 className="font-semibold leading-none tracking-tight">Create New Policy</h3>
                        </div>
                        <div className="p-6 pt-0 space-y-4">
                            <div className="space-y-2">
                                <label htmlFor="policyName" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                    Policy Name
                                </label>
                                <input
                                    id="policyName"
                                    placeholder="e.g., Data Retention Policy"
                                    value={policyName}
                                    onChange={(e) => setPolicyName(e.target.value)}
                                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                />
                            </div>

                            <div className="border-t pt-4">
                                <RuleBuilder onAddRule={addRule} />
                            </div>

                            <div className="flex justify-end">
                                <button
                                    onClick={createPolicy}
                                    className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2"
                                >
                                    Save Policy
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border bg-card text-card-foreground shadow">
                        <div className="flex flex-col space-y-1.5 p-6">
                            <h3 className="font-semibold leading-none tracking-tight">All Policies</h3>
                        </div>
                        <div className="p-6 pt-0">
                            <PolicyList policies={policies} />
                        </div>
                    </div>
                </div>

                <div className="col-span-3">
                    <div className="rounded-xl border bg-card text-card-foreground shadow sticky top-4">
                        <div className="flex flex-col space-y-1.5 p-6">
                            <h3 className="font-semibold leading-none tracking-tight">Metrics Dashboard</h3>
                        </div>
                        <div className="p-6 pt-0">
                            <MetricsDashboard />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
