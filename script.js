// ================= DATA =================
let filteredData = [...students];
let currentSort = null;

// ================= DOM =================
const searchInput = document.getElementById("searchInput");
const tableBody = document.getElementById("tableBody");
const countBar = document.getElementById("countBar");

// ================= HELPER =================
const fullName = (s) => `${s.first_name} ${s.last_name}`;

const passingLabel = (val) => (val ? "Passed" : "Failed");

// ================= BUILD ROW =================
const buildRow = (s) => {
  return `
    <tr>
      <td>${s.id}</td>
      <td>
        <div class="name-cell">
          <img class="avatar" src="${s.img_src}" alt="${fullName(s)}" loading="lazy" />
          ${fullName(s)}
        </div>
      </td>
      <td>${s.gender}</td>
      <td>${s.class}</td>
      <td>${s.marks}</td>
      <td>${passingLabel(s.passing)}</td>
      <td>${s.email}</td>
    </tr>
  `;
};

// ================= RENDER =================
const renderTable = (data) => {
  if (data.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="7">No Data Found</td></tr>`;
    countBar.textContent = "Total Students: 0";
    return;
  }

  tableBody.innerHTML = data.map(buildRow).join("");
  countBar.textContent = `Total Students: ${data.length}`;
};

// ================= SEARCH =================
searchInput.addEventListener("input", () => {
  let value = searchInput.value.toLowerCase();

  filteredData = students.filter((s) => {
    return (
      s.first_name.toLowerCase().includes(value) ||
      s.last_name.toLowerCase().includes(value) ||
      s.email.toLowerCase().includes(value)
    );
  });

  applySort();
});

// ================= SORT LOGIC =================
const applySort = () => {

  if (currentSort === "az") {
    filteredData.sort((a, b) =>
      fullName(a).localeCompare(fullName(b))
    );
  }

  else if (currentSort === "za") {
    filteredData.sort((a, b) =>
      fullName(b).localeCompare(fullName(a))
    );
  }

  else if (currentSort === "marks") {
    filteredData.sort((a, b) => a.marks - b.marks);
  }

  else if (currentSort === "class") {
    filteredData.sort((a, b) => a.class - b.class);
  }

  else if (currentSort === "passing") {
    filteredData = filteredData.filter((s) => s.passing);
  }

  else if (currentSort === "gender") {
    let males = filteredData.filter((s) => s.gender === "Male");
    let females = filteredData.filter((s) => s.gender === "Female");
    filteredData = [...males, ...females];
  }

  renderTable(filteredData);
};


function sortAZ() {
  currentSort = "az";
  filteredData = [...students];
  applySort();
}

function sortZA() {
  currentSort = "za";
  filteredData = [...students];
  applySort();
}


function sortByMarks() {
  currentSort = "marks";
  filteredData = [...students];
  applySort();
}

function sortByClass() {
  currentSort = "class";
  filteredData = [...students];
  applySort();
}

function showPassing() {
  currentSort = "passing";
  filteredData = [...students];
  applySort();
}

function sortByGender() {
  currentSort = "gender";
  filteredData = [...students];
  applySort();
}

renderTable(students);
