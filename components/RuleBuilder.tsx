import React, { useState } from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function RuleBuilder({ onAddRule }: any) {
    const [field, setField] = useState("");
    const [operator, setOperator] = useState("equals");
    const [value, setValue] = useState("");

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                    placeholder="Field"
                    value={field}
                    onChange={(e) => setField(e.target.value)}
                />

                <Select value={operator} onValueChange={setOperator}>
                    <SelectTrigger>
                        <SelectValue placeholder="Operator" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="equals">Equals</SelectItem>
                        <SelectItem value="contains">Contains</SelectItem>
                        <SelectItem value="gt">Greater Than</SelectItem>
                        <SelectItem value="lt">Less Than</SelectItem>
                    </SelectContent>
                </Select>

                <Input
                    placeholder="Value"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />
            </div>

            <Button
                onClick={() => onAddRule({ field, operator, value })}
                className="w-full sm:w-auto"
            >
                Add Rule
            </Button>
        </div>
    );
}
