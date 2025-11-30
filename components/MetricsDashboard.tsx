import React, { useEffect, useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MetricsDashboard() {
    const [metrics, setMetrics] = useState({
        requestsPerMinute: 120,
        successRate: 98.4,
        avgLatencyMs: 240,
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setMetrics({
                requestsPerMinute: Math.floor(Math.random() * 200),
                successRate: 95 + Math.random() * 5,
                avgLatencyMs: 200 + Math.random() * 200,
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="grid gap-4 md:grid-cols-1">
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Requests per Minute</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{metrics.requestsPerMinute}</div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{metrics.successRate.toFixed(2)}%</div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Avg Latency (ms)</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{metrics.avgLatencyMs.toFixed(0)}ms</div>
                </CardContent>
            </Card>
        </div>
    );
}
