const form = document.getElementById('registrationForm');
const tableBody = document.querySelector('#studentsTable tbody');
const studentsKey = 'studentsData';

let students = JSON.parse(localStorage.getItem(studentsKey)) || [];
let editIndex = null;

// Utility validation functions
function isAlpha(str) {
    return /^[A-Za-z\s]+$/.test(str);
}
function isNumeric(str) {
    return /^\d+$/.test(str);
}
function isValidEmail(str) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);
}
function isValidContact(str) {
    return /^\d{10}$/.test(str);
}

// Render students table
function renderTable() {
    tableBody.innerHTML = '';
    students.forEach((student, idx) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.studentId}</td>
            <td>${student.email}</td>
            <td>${student.contact}</td>
            <td>
                <button class="edit-btn" data-index="${idx}">Edit</button>
                <button class="delete-btn" data-index="${idx}">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
    addTableEventListeners();
    // Add vertical scrollbar if more than 5 records
    const tableSection = document.querySelector('.display-section');
    if (students.length > 5) {
        tableSection.style.maxHeight = '350px';
        tableSection.style.overflowY = 'auto';
    } else {
        tableSection.style.maxHeight = '';
        tableSection.style.overflowY = '';
    }
}

// Save to localStorage
function saveStudents() {
    localStorage.setItem(studentsKey, JSON.stringify(students));
}

// Add or Edit student
form.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const studentId = document.getElementById('studentId').value.trim();
    const email = document.getElementById('email').value.trim();
    const contact = document.getElementById('contact').value.trim();

    // Validation
    if (!name || !studentId || !email || !contact) {
        alert('All fields are required.');
        return;
    }
    if (!isAlpha(name)) {
        alert('Student name must contain only letters and spaces.');
        return;
    }
    if (!isNumeric(studentId)) {
        alert('Student ID must contain only numbers.');
        return;
    }
    if (!isValidEmail(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    if (!isValidContact(contact)) {
        alert('Contact No. must be a 10-digit number.');
        return;
    }

    const studentData = { name, studentId, email, contact };

    if (editIndex !== null) {
        students[editIndex] = studentData;
        editIndex = null;
        form.querySelector('button[type="submit"]').textContent = 'Add/Register';
    } else {
        students.push(studentData);
    }
    saveStudents();
    renderTable();
    form.reset();
});

// Edit and Delete event listeners
function addTableEventListeners() {
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.onclick = function() {
            editIndex = Number(this.dataset.index);
            const student = students[editIndex];
            document.getElementById('name').value = student.name;
            document.getElementById('studentId').value = student.studentId;
            document.getElementById('email').value = student.email;
            document.getElementById('contact').value = student.contact;
            form.querySelector('button[type="submit"]').textContent = 'Update';
        };
    });
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.onclick = function() {
            const idx = Number(this.dataset.index);
            if (confirm('Are you sure you want to delete this record?')) {
                students.splice(idx, 1);
                saveStudents();
                renderTable();
            }
        };
    });
}

// Initial render
renderTable();