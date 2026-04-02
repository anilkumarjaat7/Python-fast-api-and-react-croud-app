import { useEffect, useState } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "./api";
import "./App.css";

import UserList from "./componenets/UserList";
import UserForm from "./componenets/UserForm";

function App() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  const fetchUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ADD or UPDATE
  const handleSubmit = async (data) => {
    if (editUser) {
      await updateUser(editUser.id, data);
      setEditUser(null);
    } else {
      await createUser(data);
    }

    fetchUsers();
  };

  // DELETE
  const handleDelete = async (id) => {
    await deleteUser(id);
    fetchUsers();
  };

  // EDIT
  const handleEdit = (user) => {
    setEditUser(user);
  };

  return (
    <div className="app-shell">
      <div className="app-card">
        <h1 className="app-title">FastAPI + React CRUD</h1>

        <UserForm onSubmit={handleSubmit} editUser={editUser} />

        <UserList users={users} onDelete={handleDelete} onEdit={handleEdit} />
      </div>
    </div>
  );
}

export default App;
