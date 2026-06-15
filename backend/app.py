from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# In-memory data store
students = []

# Helper function to find a student by USN
def find_student(usn):
    return next((student for student in students if student['usn'] == usn), None)

# 1. Student Registration (Add a new student)
@app.route('/students', methods=['POST'])
def add_student():
    data = request.get_json()
    
    # Input validation
    required_fields = ['name', 'usn', 'department', 'semester', 'cgpa']
    if not all(field in data for field in required_fields):
        return jsonify({"error": "Missing required fields"}), 400
    
    if find_student(data['usn']):
        return jsonify({"error": "Student with this USN already exists"}), 409

    new_student = {
        "name": data['name'],
        "usn": data['usn'],
        "department": data['department'],
        "semester": data['semester'],
        "cgpa": data['cgpa']
    }
    students.append(new_student)
    return jsonify({"message": "Student added successfully"}), 201

# 2. View all students
@app.route('/students', methods=['GET'])
def get_students():
    return jsonify(students), 200

# 3. Search student by USN
@app.route('/students/<string:usn>', methods=['GET'])
def get_student_by_usn(usn):
    student = find_student(usn)
    if student:
        return jsonify(student), 200
    return jsonify({"error": "Student not found"}), 404

# 4. Update student details
@app.route('/students/<string:usn>', methods=['PUT'])
def update_student(usn):
    student = find_student(usn)
    if not student:
        return jsonify({"error": "Student not found"}), 404
        
    data = request.get_json()
    
    # Update fields
    student['name'] = data.get('name', student['name'])
    student['department'] = data.get('department', student['department'])
    student['semester'] = data.get('semester', student['semester'])
    student['cgpa'] = data.get('cgpa', student['cgpa'])
    
    return jsonify({"message": "Student updated successfully"}), 200

# 5. Delete student record
@app.route('/students/<string:usn>', methods=['DELETE'])
def delete_student(usn):
    global students
    initial_len = len(students)
    students = [s for s in students if s['usn'] != usn]
    
    if len(students) < initial_len:
        return jsonify({"message": "Student deleted successfully"}), 200
    
    return jsonify({"error": "Student not found"}), 404

# Root endpoint
@app.route('/')
def index():
    return "Welcome to the Student Management System API!"

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
