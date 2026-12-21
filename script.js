function formatJSON() {
    const input = document.getElementById("jsonInput").value.trim();
    const output = document.getElementById("output");

    if (!input) {
        output.textContent = "Please enter JSON to format.";
        return;
    }

    try {
        const parsed = JSON.parse(input);

        output.textContent = JSON.stringify(parsed, null, 2);
    } catch (error) {
        output.textContent = `Invalid JSON: ${error.message}`;
    }
}
