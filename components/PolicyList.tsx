import React from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PolicyList({ policies }: any) {
    return (
        <div className="space-y-4">
            {policies.map((p: any, idx: number) => (
                <Card key={idx}>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base font-medium">{p.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="text-xs bg-muted p-2 rounded overflow-auto">
                            {JSON.stringify(p, null, 2)}
                        </pre>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
