document.getElementById('studentForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const form = event.target;
    const outputDiv = document.getElementById('output');
    const outputList = outputDiv.querySelector('.list-group');
    outputList.innerHTML = '';

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    for (const [key, value] of Object.entries(data)) {
        if (value) {
            const listItem = document.createElement('li');
            listItem.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center');
            listItem.innerHTML = `<strong>${formatKey(key)}:</strong> <span>${value}</span>`;
            outputList.appendChild(listItem);
        }
    }


    outputDiv.style.display = 'block';
});

function formatKey(key) {

    return key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
}