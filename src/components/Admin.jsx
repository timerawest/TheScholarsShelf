import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../css/Admins.css';

axios.defaults.withCredentials = true;

const Admins = () => {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAdmins = () => {
    setLoading(true);

    axios.get('http://localhost:3001/api/admin/admins')
      .then(res => {
        setAdmins(res.data.admins || []);
      })
      .catch(err => {
        console.log("FETCH ADMINS ERROR:", err);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  return (
    <div className="admins-container">
      <h1>Admin Management</h1>

      {/* ADD ADMIN */}
      <div className="add-admin">
        <Link to="/addadmin" className="add-admin-btn">
          Add Admin
        </Link>
      </div>

      {/* LIST */}
      {loading ? (
        <p className="loading">Loading admins...</p>
      ) : admins.length === 0 ? (
        <p className="empty">No admins found</p>
      ) : (
        <div className="admin-list">
          {admins.map(a => (
            <div key={a._id} className="admin-card">
              <div className="admin-info">
                <p className="admin-name">
                  {a.firstName && a.lastName
                    ? `${a.firstName} ${a.lastName}`
                    : "Unnamed Admin"}
                </p>
                <p className="admin-email">{a.username}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Admins;