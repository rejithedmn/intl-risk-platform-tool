import React, { useState } from "react";

export default function JsonEditor({ value, onChange }: any) {
    const [text, setText] = useState(JSON.stringify(value, null, 2));

    const handleChange = (v: string) => {
        setText(v);
        try {
            const parsed = JSON.parse(v);
            onChange(parsed);
        } catch (e) { }
    };

    return (
        <textarea
            value={text}
            onChange={(e) => handleChange(e.target.value)}
            className="flex min-h-[400px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 font-mono"
        />
    );
}
