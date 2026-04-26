import { useEffect, useState } from "react";
import ApplicationForm from "../components/ApplicationForm";
import ApplicationList from "../components/ApplicationList";
import { getApplications } from "../services/api";

const Dashboard = () => {
  const [applications, setApplications] = useState([]);
  const [filterStatus, setFilterStatus] = useState("All");

  const fetchApplications = async () => {
    const data = await getApplications();
    setApplications(data);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  useEffect(() => {
    fetchApplications();
  }, []);

    //Filter logic
  const filteredApplications =
    filterStatus === "All"
      ? applications
      : applications.filter(app => app.status === filterStatus);

    const stats = {
      total: applications.length,
      applied: applications.filter(app => app.status === "Applied").length,
      interview: applications.filter(app => app.status === "Interview").length,
      offer: applications.filter(app => app.status === "Offer").length,
      rejected: applications.filter(app => app.status === "Rejected").length,
    };

  return (
    <div>
      <button onClick={handleLogout}>Logout</button>
        <h1>Job Application Tracker</h1>
        <div style={{ display: "flex", gap: "15px" }}>
  <div>Total: {stats.total}</div>
  <div>Applied: {stats.applied}</div>
  <div>Interview: {stats.interview}</div>
  <div>Offer: {stats.offer}</div>
  <div>Rejected: {stats.rejected}</div>
</div>
        <select onChange={(e) => setFilterStatus(e.target.value)}>
            <option>All</option>
            <option>Applied</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
        </select>

        <ApplicationForm onAdd={fetchApplications} />
        <ApplicationList applications={filteredApplications} onChange={fetchApplications}/>
    
    </div>
  );
};

export default Dashboard;
