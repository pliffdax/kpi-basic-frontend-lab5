const VARIANT_NUMBER = 101;

const effectiveVariant = ((VARIANT_NUMBER - 1) % 15) + 1;

const VARIANT_ROWS = [1, 4, 6, 7, 8];

const CELL_NUMBER = ((VARIANT_NUMBER - 1) % 36) + 1;

const dblMode = ((VARIANT_NUMBER - 1) % 10) + 1;


const FIELD_DEFS = {
  1: {
    name: "fullName",
    label: "ПІБ",
    placeholder: "ТТТТТТ Т.Т.",
    pattern: /^[А-ЯІЇЄҐ][а-яіїєґ']+\s+[А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/u,
    error: 'Формат: "Прізвище І.О."',
  },
  4: {
    name: "phone",
    label: "Телефон",
    placeholder: "(ЧЧЧ)-ЧЧЧ-ЧЧ-ЧЧ",
    pattern: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/,
    error: 'Формат: "(123)-456-78-90"',
  },
  6: {
    name: "faculty",
    label: "Факультет",
    placeholder: "ТТТТ",
    pattern: /^[A-Za-zА-ЯІЇЄҐ]{4}$/u,
    error: "4 літери (наприклад, ФІОТ)",
  },
  7: {
    name: "birthDate",
    label: "Дата народж.",
    placeholder: "ЧЧ.ЧЧ.ЧЧЧЧ",
    pattern: /^\d{2}\.\d{2}\.\d{4}$/,
    error: "Формат дати: 14.07.2006",
  },
  8: {
    name: "address",
    label: "Адреса",
    placeholder: "м. ЧЧЧЧЧЧ",
    pattern: /^м\.\s?.+/i,
    error: 'Почніть з "м. ..."',
  },
};

const form = document.getElementById("userForm");
const formFieldsContainer = document.getElementById("formFields");

const activeFields = VARIANT_ROWS.map((rowNumber) => FIELD_DEFS[rowNumber]);

activeFields.forEach((fieldDef) => {
  const row = document.createElement("div");
  row.className = "form-row";
  row.dataset.fieldName = fieldDef.name;

  const label = document.createElement("label");
  label.textContent = fieldDef.label;

  const input = document.createElement("input");
  input.type = "text";
  input.name = fieldDef.name;
  input.placeholder = fieldDef.placeholder || "";

  const error = document.createElement("div");
  error.className = "error-message";

  row.appendChild(label);
  row.appendChild(input);
  row.appendChild(error);
  formFieldsContainer.appendChild(row);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let hasErrors = false;
  const resultData = {};

  activeFields.forEach((fieldDef) => {
    const row = form.querySelector(`[data-field-name="${fieldDef.name}"]`);
    const input = row.querySelector("input");
    const errorEl = row.querySelector(".error-message");

    const value = input.value.trim();
    const isValid = fieldDef.pattern.test(value);

    if (!isValid) {
      hasErrors = true;
      row.classList.add("invalid");
      errorEl.textContent = fieldDef.error;
    } else {
      row.classList.remove("invalid");
      errorEl.textContent = "";
      resultData[fieldDef.label] = value;
    }
  });

  if (hasErrors) {
    return;
  }

  const win = window.open("", "resultWindow", "width=400,height=400");
  if (win) {
    win.document.write("<h2>Введені дані</h2>");
    win.document.write("<ul>");
    Object.entries(resultData).forEach(([label, value]) => {
      win.document.write(`<li><strong>${label}:</strong> ${value}</li>`);
    });
    win.document.write("</ul>");
    win.document.close();
  }
});

const table = document.getElementById("numbersTable");
const colorPicker = document.getElementById("colorPicker");

let num = 1;
for (let r = 0; r < 6; r++) {
  const tr = document.createElement("tr");
  for (let c = 0; c < 6; c++) {
    const td = document.createElement("td");
    td.textContent = num;
    td.dataset.num = String(num);
    tr.appendChild(td);
    num++;
  }
  table.appendChild(tr);
}

function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function paintCell(cell, color) {
  cell.style.backgroundColor = color;
}

table.addEventListener("mouseover", (event) => {
  const cell = event.target.closest("td");
  if (!cell) return;

  if (Number(cell.dataset.num) === CELL_NUMBER) {
    paintCell(cell, getRandomColor());
  }
});

table.addEventListener("click", (event) => {
  const cell = event.target.closest("td");
  if (!cell) return;

  if (Number(cell.dataset.num) === CELL_NUMBER) {
    paintCell(cell, colorPicker.value);
  }
});

table.addEventListener("dblclick", (event) => {
  const cell = event.target.closest("td");
  if (!cell) return;

  if (Number(cell.dataset.num) !== CELL_NUMBER) return;

  const rowIndex = cell.parentElement.rowIndex;
  const colIndex = cell.cellIndex;

  switch (dblMode) {
    case 1: {
      const row = table.rows[rowIndex];
      for (const td of row.cells) {
        paintCell(td, colorPicker.value);
      }
      break;
    }
    case 2: {
      for (const row of table.rows) {
        paintCell(row.cells[colIndex], colorPicker.value);
      }
      break;
    }
    case 3: {
      for (let i = 0; i < 6; i++) {
        paintCell(table.rows[i].cells[i], colorPicker.value);
      }
      break;
    }
    case 4: {
      for (let i = 0; i < 6; i++) {
        paintCell(table.rows[i].cells[5 - i], colorPicker.value);
      }
      break;
    }
    case 5: {
      for (const row of table.rows) {
        for (const td of row.cells) {
          if (td !== cell) {
            paintCell(td, colorPicker.value);
          }
        }
      }
      break;
    }
    case 6: {
      for (let r = rowIndex; r < 6; r++) {
        for (let c = colIndex; c < 6; c++) {
          paintCell(table.rows[r].cells[c], colorPicker.value);
        }
      }
      break;
    }
    case 7: {
      for (let r = rowIndex; r < 6; r += 2) {
        const row = table.rows[r];
        for (const td of row.cells) {
          paintCell(td, colorPicker.value);
        }
      }
      break;
    }
    case 8: {
      for (let c = colIndex; c < 6; c += 2) {
        for (const row of table.rows) {
          paintCell(row.cells[c], colorPicker.value);
        }
      }
      break;
    }
    case 9: {
      for (let r = rowIndex; r < 6; r += 2) {
        paintCell(table.rows[r].cells[colIndex], colorPicker.value);
      }
      break;
    }
    case 10: {
      const row = table.rows[rowIndex];
      for (let c = colIndex; c < 6; c += 2) {
        paintCell(row.cells[c], colorPicker.value);
      }
      break;
    }
    default:
      break;
  }
});
