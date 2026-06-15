document.addEventListener('DOMContentLoaded', () => {
    const studentForm = document.getElementById('student-form');
    const studentTableBody = document.getElementById('student-table-body');
    const searchBtn = document.getElementById('search-btn');
    const searchUsnInput = document.getElementById('search-usn');
    const viewAllBtn = document.getElementById('view-all-btn');
    const formMessage = document.getElementById('form-message');
    const tableMessage = document.getElementById('table-message');
    const submitBtn = document.getElementById('submit-btn');
    const studentIdInput = document.getElementById('student-id');

    const apiUrl = 'http://127.0.0.1:5000/students';

    // Function to display messages
    const showMessage = (element, message, type) => {
        element.textContent = message;
        element.className = type;
        setTimeout(() => {
            element.textContent = '';
            element.className = '';
        }, 3000);
    };

    // Fetch and display all students
    const fetchStudents = async () => {
        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const students = await response.json();
            studentTableBody.innerHTML = '';
            if (students.length === 0) {
                tableMessage.textContent = 'No students found.';
                return;
            }
            students.forEach(student => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${student.name}</td>
                    <td>${student.usn}</td>
                    <td>${student.department}</td>
                    <td>${student.semester}</td>
                    <td>${student.cgpa}</td>
                    <td>
                        <button class="edit-btn" data-usn="${student.usn}">Edit</button>
                        <button class="delete-btn" data-usn="${student.usn}">Delete</button>
                    </td>
                `;
                studentTableBody.appendChild(row);
            });
        } catch (error) {
            showMessage(tableMessage, `Error: ${error.message}`, 'error');
        }
    };

    // Add or Update a student
    studentForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const studentId = studentIdInput.value;
        const studentData = {
            name: document.getElementById('name').value,
            usn: document.getElementById('usn').value,
            department: document.getElementById('department').value,
            semester: document.getElementById('semester').value,
            cgpa: document.getElementById('cgpa').value,
        };

        const method = studentId ? 'PUT' : 'POST';
        const url = studentId ? `${apiUrl}/${studentData.usn}` : apiUrl;

        try {
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(studentData),
            });
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.error || 'Failed to save student');
            }
            showMessage(formMessage, result.message, 'success');
            studentForm.reset();
            studentIdInput.value = '';
            submitBtn.textContent = 'Add Student';
            document.getElementById('usn').readOnly = false;
            fetchStudents();
        } catch (error) {
            showMessage(formMessage, `Error: ${error.message}`, 'error');
        }
    });

    // Edit or Delete a student
    studentTableBody.addEventListener('click', async (e) => {
        const usn = e.target.dataset.usn;
        if (e.target.classList.contains('edit-btn')) {
            // Fetch student details and populate the form for editing
            try {
                const response = await fetch(`${apiUrl}/${usn}`);
                if (!response.ok) {
                    throw new Error('Student not found');
                }
                const student = await response.json();
                document.getElementById('student-id').value = student.usn;
                document.getElementById('name').value = student.name;
                document.getElementById('usn').value = student.usn;
                document.getElementById('department').value = student.department;
                document.getElementById('semester').value = student.semester;
                document.getElementById('cgpa').value = student.cgpa;
                
                document.getElementById('usn').readOnly = true; // USN should not be changed
                submitBtn.textContent = 'Update Student';
                window.scrollTo(0, 0); // Scroll to top to see the form
            } catch (error) {
                showMessage(tableMessage, `Error: ${error.message}`, 'error');
            }
        }

        if (e.target.classList.contains('delete-btn')) {
            if (confirm('Are you sure you want to delete this student?')) {
                try {
                    const response = await fetch(`${apiUrl}/${usn}`, {
                        method: 'DELETE',
                    });
                    const result = await response.json();
                    if (!response.ok) {
                        throw new Error(result.error || 'Failed to delete student');
                    }
                    showMessage(tableMessage, result.message, 'success');
                    fetchStudents();
                } catch (error) {
                    showMessage(tableMessage, `Error: ${error.message}`, 'error');
                }
            }
        }
    });

    // Search for a student by USN
    searchBtn.addEventListener('click', async () => {
        const usn = searchUsnInput.value.trim();
        if (!usn) {
            showMessage(tableMessage, 'Please enter a USN to search.', 'error');
            return;
        }
        try {
            const response = await fetch(`${apiUrl}/${usn}`);
            if (!response.ok) {
                studentTableBody.innerHTML = '';
                tableMessage.textContent = 'Student not found.';
                return;
            }
            const student = await response.json();
            studentTableBody.innerHTML = '';
            tableMessage.textContent = '';
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.name}</td>
                <td>${student.usn}</td>
                <td>${student.department}</td>
                <td>${student.semester}</td>
                <td>${student.cgpa}</td>
                <td>
                    <button class="edit-btn" data-usn="${student.usn}">Edit</button>
                    <button class="delete-btn" data-usn="${student.usn}">Delete</button>
                </td>
            `;
            studentTableBody.appendChild(row);
        } catch (error) {
            showMessage(tableMessage, `Error: ${error.message}`, 'error');
        }
    });

    // View all students
    viewAllBtn.addEventListener('click', () => {
        searchUsnInput.value = '';
        tableMessage.textContent = '';
        fetchStudents();
    });

    // Initial fetch of students
    fetchStudents();
});