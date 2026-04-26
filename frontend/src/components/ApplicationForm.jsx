import { useState } from "react";
import { createApplication } from "../services/api";

const ApplicationForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    source: "",
    status: "Applied",
    notes: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createApplication(formData);
    setFormData({
      company: "",
      role: "",
      source: "",
      status: "Applied",
      notes: ""
    });
    onAdd();
  };

  return (
<form className="card form" onSubmit={handleSubmit}>
  
  {/* Row 1 */}
  <input name="company" placeholder="Company" onChange={handleChange} required />
  <input name="role" placeholder="Role" onChange={handleChange} required />
  <input name="source" placeholder="Source" onChange={handleChange} />
  
  <select name="status" onChange={handleChange}>
    <option>Applied</option>
    <option>Interview</option>
    <option>Offer</option>
    <option>Rejected</option>
  </select>

  {/* Row 2 (FULL WIDTH) */}
  <textarea
    name="notes"
    placeholder="Notes"
    onChange={handleChange}
    className="notes-input"
  />

  {/* Button */}
  <button type="submit">Add</button>

</form>
  );
};

export default ApplicationForm;
