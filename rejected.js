const rejectedAppeals = [
    {
        id: "AP-101",
        name: "Ibrahim Musa",
        matric: "CSC/21/032",
        type: "Exam Absence",
        reason: "No supporting documents",
        date: "2025-02-11"
    },
    {
        id: "AP-108",
        name: "Blessing Ade",
        matric: "BUS/20/117",
        type: "Late Registration",
        reason: "Appeal submitted after deadline",
        date: "2025-02-13"
    }
];

const tableBody = document.getElementById("rejectedAppeals");

rejectedAppeals.forEach(appeal => {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${appeal.id}</td>
        <td>${appeal.name}</td>
        <td>${appeal.matric}</td>
        <td>${appeal.type}</td>
        <td>${appeal.reason}</td>
        <td>${appeal.date}</td>
    `;

    tableBody.appendChild(row);
});
