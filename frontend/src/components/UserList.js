import { Link } from "react-router-dom";
export default function UserList({ users }) {
  if (!users || users.length === 0) return <p>No users yet.</p>;
  return (
    <table className="users">
      <thead>
        <tr><th>Name</th><th>Email</th><th>Phone</th><th>Company</th><th>Actions</th></tr>
      </thead>
      <tbody>
        {users.map(u => (
          <tr key={u.id || u._id}>
            <td>{u.name}</td>
            <td>{u.email}</td>
            <td>{u.phone}</td>
            <td>{u.company}</td>
            <td>
              <Link to={`/user/${u.id || u._id}`}>View</Link>{" | "}
              <Link to={`/edit/${u.id || u._id}`}>Edit</Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
