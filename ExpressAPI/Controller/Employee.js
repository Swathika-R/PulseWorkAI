import mongoose from 'mongoose';

const EmployeeSchema = new mongoose.Schema({
    name: String,
    age: Number,
    department: String,
    salary: Number
});

const Employee = mongoose.model('Employee', EmployeeSchema);

export default Employee;