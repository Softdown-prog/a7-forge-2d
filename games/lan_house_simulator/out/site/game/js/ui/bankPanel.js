export function installBankPanel(doc, port, isActive, onPayment) {
    const host = doc.getElementById("angular-bank-panel");
    let previous = "";
    host?.addEventListener("lhs:bank-request", event => {
        const detail = event.detail;
        if (!detail?.request || !isActive())
            return;
        detail.response = port.request(detail.request);
        if (detail.response.ok)
            onPayment();
    });
    return { render() {
            if (!host)
                return;
            const view = isActive() ? port.snapshot() : null;
            const key = JSON.stringify(view);
            if (key === previous)
                return;
            previous = key;
            host.dispatchEvent(new CustomEvent("lhs:bank-updated", { detail: view }));
        } };
}
