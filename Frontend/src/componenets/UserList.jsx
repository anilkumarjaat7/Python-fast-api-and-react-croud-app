function UserList({ users, onDelete, onEdit }) {
  return (
    <div className="user-list">
      <h2 className="list-title">User List</h2>

      {users.length === 0 && <p className="empty-state">No users found.</p>}

      {users.map((user) => (
        <div className="user-item" key={user.id}>
          <p className="user-text">
            {user.name} - {user.email}
          </p>

          <div className="user-actions">
            <button className="btn btn-secondary" onClick={() => onEdit(user)}>
              Edit
            </button>

            <button
              className="btn btn-danger"
              onClick={() => onDelete(user.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default UserList;
