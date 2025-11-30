export async function fetchMapping() {
    const res = await fetch("/api/mapping");
    return res.json();
}

export async function updateMapping(payload: any) {
    await fetch("/api/mapping", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
}

export async function fetchPolicies() {
    const res = await fetch("/api/policy");
    return res.json();
}

export async function updatePolicies(payload: any) {
    await fetch("/api/policy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
}
