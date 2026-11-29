import { useState } from "react";
import styles from "./StudentRegistration.module.css";

const subjectsList = ["Mathematics", "Science", "English"];

const StudentRegistration = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    grade: "",
    subjects: [],
  });
  const [errors, setErrors] = useState({});

  const validate = (values) => {
    const newErrors = {};

    if (values.name.trim() === "") {
      newErrors.name = "Name is required";
    }

    if (values.email.trim() === "") {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      newErrors.email = "Email is not valid";
    }

    if (values.grade === "") {
      newErrors.grade = "Please select a grade";
    }

    if (values.subjects.length === 0) {
      newErrors.subjects = "Select at least one subject";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubjectChange = (subject) => {
    const updated = form.subjects.includes(subject)
      ? form.subjects.filter((s) => s !== subject)
      : [...form.subjects, subject];
    setForm({ ...form, subjects: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate(form);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      alert("Please fix the errors in the form");
      return;
    }

    alert(
      `Registration successful!\n\n` +
        `Name: ${form.name}\n` +
        `Email: ${form.email}\n` +
        `Grade: ${form.grade}\n` +
        `Subjects: ${form.subjects.join(", ")}`
    );

    setForm({ name: "", email: "", grade: "", subjects: [] });
    setErrors({});
  };

  return (
    <div className={styles.page}>
      <form className={styles.card} onSubmit={handleSubmit} noValidate>
        <h2 className={styles.title}>Student Registration</h2>

        <div className={styles.field}>
          <label className={styles.label}>Student Name</label>
          <input
            className={styles.input}
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <p className={styles.error}>{errors.name}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Email</label>
          <input
            className={styles.input}
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <p className={styles.error}>{errors.email}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Grade Level</label>
          <select
            className={styles.select}
            name="grade"
            value={form.grade}
            onChange={handleChange}
          >
            <option value="">Select Grade</option>
            <option value="Grade 9">Grade 9</option>
            <option value="Grade 10">Grade 10</option>
            <option value="Grade 11">Grade 11</option>
            <option value="Grade 12">Grade 12</option>
          </select>
          {errors.grade && <p className={styles.error}>{errors.grade}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Subjects Interest</label>
          {subjectsList.map((subject) => (
            <label key={subject} className={styles.checkbox}>
              <input
                type="checkbox"
                checked={form.subjects.includes(subject)}
                onChange={() => handleSubjectChange(subject)}
              />
              {subject}
            </label>
          ))}
          {errors.subjects && <p className={styles.error}>{errors.subjects}</p>}
        </div>

        <button className={styles.button} type="submit">
          Register
        </button>
      </form>
    </div>
  );
};

export default StudentRegistration;