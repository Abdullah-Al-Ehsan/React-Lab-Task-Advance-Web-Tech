import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import { useStudents } from "../context/StudentContext";
import type { Student } from "../types";


interface FormValues {
  fullName: string;
  id: string;
  major: string;
  gpa: string;
  courses: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const emptyValues: FormValues = {
  fullName: "",
  id: "",
  major: "",
  gpa: "",
  courses: "",
};

const COURSE_COLORS = ["#4f46e5", "#059669", "#d97706", "#dc2626", "#0891b2"];

// Pure function: same input -> same output, no state, easy to reason about
const validate = (v: FormValues, existingIds: string[]): FormErrors => {
  const errors: FormErrors = {};

  if (!v.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  const id = v.id.trim();
  if (!id) {
    errors.id = "Student ID is required.";
  } else if (!/^\d+(-\d+)*$/.test(id)) {
    errors.id = "Student ID must be numeric (for example 22-12345-3).";
  } else if (existingIds.includes(id)) {
    errors.id = "This Student ID already exists.";
  }

  if (!v.major.trim()) {
    errors.major = "Major is required.";
  }

  const gpaText = v.gpa.trim();
  if (!gpaText) {
    errors.gpa = "GPA is required.";
  } else if (Number.isNaN(Number(gpaText))) {
    errors.gpa = "GPA must be a number.";
  } else if (Number(gpaText) < 0 || Number(gpaText) > 4) {
    errors.gpa = "GPA must be between 0 and 4.0.";
  }

  return errors;
};


const buildStudent = (v: FormValues): Student => {
  const id = v.id.trim();
  const courses = v.courses
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name, i) => ({
      name,
      color: COURSE_COLORS[i % COURSE_COLORS.length],
    }));

  return {
    id,
    name: v.fullName.trim(),
    avatar: `https://i.pravatar.cc/150?u=${encodeURIComponent(id)}`,
    gpa: Number(v.gpa),
    major: v.major.trim(),
    credits: 0,
    courses,
  };
};

interface FormFieldProps {
  label: string;
  name: keyof FormValues;
  value: string;
  error?: string;
  placeholder?: string;
  inputMode?: "text" | "decimal" | "numeric";
  wide?: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}


const FormField = ({ label, name, value, error, placeholder, inputMode,wide, onChange} 
    : FormFieldProps) => {
  return (
    <div className={`field ${wide ? "full" : ""}`}>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type="text"
        inputMode={inputMode}
        className={`form-input ${error ? "invalid" : ""}`}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && (
        <p className="field-error" id={`${name}-error`}>
          {error}
        </p>
      )}
    </div>
  );
};

const AddStudentForm = () => {
  const { students, addStudent } = useStudents();
  const existingIds = students.map((s) => s.id);

  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Auto-dismiss the notification after 3 seconds
  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => setNotification(null), 3000);
    return () => clearTimeout(timer);
  }, [notification]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (submitted) setErrors(validate(next, existingIds));
  };

  const resetForm = () => {
    setValues(emptyValues);
    setErrors({});
    setSubmitted(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);

    const foundErrors = validate(values, existingIds);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    const newStudent = buildStudent(values);
    addStudent(newStudent);
    resetForm();
    setNotification(`${newStudent.name} (${newStudent.id}) was added successfully.`);
  };

  return (
    <>
      <form className="add-student" onSubmit={handleSubmit} noValidate>
        <h3>Add Student</h3>

        <div className="form-grid">
          <FormField
            label="Full Name"
            name="fullName"
            value={values.fullName}
            error={errors.fullName}
            placeholder="e.g. Nusrat Jahan"
            onChange={handleChange}
          />
          <FormField
            label="Student ID"
            name="id"
            value={values.id}
            error={errors.id}
            placeholder="e.g. 24-34571-1"
            inputMode="numeric"
            onChange={handleChange}
          />
          <FormField
            label="Major"
            name="major"
            value={values.major}
            error={errors.major}
            placeholder="e.g. Computer Science"
            onChange={handleChange}
          />
          <FormField
            label="GPA"
            name="gpa"
            value={values.gpa}
            error={errors.gpa}
            placeholder="0 - 4.0"
            inputMode="decimal"
            onChange={handleChange}
          />
          <FormField
            label="Courses (comma-separated)"
            name="courses"
            value={values.courses}
            error={errors.courses}
            placeholder="e.g. Algorithms, Databases, Networks"
            wide
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="form-submit">
            Add Student
          </button>
          <button type="button" className="form-reset" onClick={resetForm}>
            Clear
          </button>
        </div>
      </form>

      {notification && (
        <div className="toast" role="status">
          ✓ {notification}
        </div>
      )}
    </>
  );
};

export default AddStudentForm;