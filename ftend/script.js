let data = [];

fetch('data.json')
  .then(res => res.json())
  .then(json => {
    data = json;
    renderTable(data);
  });

function renderTable(items) {
  const tbody = document.querySelector('#dataTable tbody');
  tbody.innerHTML = '';
  if(items.length === 0) return;

  const thead = document.querySelector('#dataTable thead');
  if (thead.innerHTML === '') {
    const headers = Object.keys(items[0]);
    let headRow = '<tr>';
    headers.forEach(h => headRow += `<th>${h.charAt(0).toUpperCase() + h.slice(1)}</th>`);
    headRow += '</tr>';
    thead.innerHTML = headRow;
  }

  items.forEach(item => {
    const row = document.createElement('tr');
    let rowHTML = '';
    for(const key in item) rowHTML += `<td>${item[key]}</td>`;
    row.innerHTML = rowHTML;
    tbody.appendChild(row);
  });
}

document.getElementById('search').addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = data.filter(item =>
    Object.values(item).some(val => String(val).toLowerCase().includes(query))
  );
  renderTable(filtered);
});
