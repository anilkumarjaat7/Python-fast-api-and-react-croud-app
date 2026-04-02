import { useState } from "react";
import { useEffect } from "react";

function UserForm({ onSubmit, editUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (editUser) {
      setName(editUser.name);
      setEmail(editUser.email);
    }
  }, [editUser]);

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({ name, email });

    setName("");
    setEmail("");
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <h3 className="form-title">{editUser ? "Update User" : "Add User"}</h3>

      <input
        className="form-input"
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="form-input"
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button className="btn btn-primary" type="submit">
        {editUser ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default UserForm;
