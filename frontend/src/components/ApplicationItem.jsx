import { deleteApplication, updateApplication } from "../services/api";

const ApplicationItem = ({ application, onChange }) => {

  const handleDelete = async () => {
    if (window.confirm("Delete this application?")) {
      await deleteApplication(application._id);
      onChange();
    }
  };

  const handleStatusChange = async (e) => {
    await updateApplication(application._id, {
      status: e.target.value
    });
    onChange();
  };

  const getStatusClass = (status) => {
    return status.toLowerCase();
  };

  return (
    <div className="card">
    
      <div className="card-info">
        <strong>{application.company}</strong>
        <span>{application.role}</span>
        <small>{application.source}</small>

        {application.notes && (
          <p className="notes">{application.notes}</p>
        )}

        <span className={`status ${getStatusClass(application.status)}`}>
          {application.status}
        </span>
      </div>

      <div>
        <select value={application.status} onChange={handleStatusChange}>
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <button onClick={handleDelete}>Delete</button>
      </div>

    </div>
  );
};

export default ApplicationItem;