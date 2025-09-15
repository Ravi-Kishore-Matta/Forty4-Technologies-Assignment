import { useEffect, useState } from "react";
import API from "../utils/api";
import UserList from "../components/UserList";

export default function Dashboard(){
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      const res = await API.get("/users");
      setUsers(res.data);
    } catch (err) {
      alert("Failed to load users");
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h1>User Dashboard</h1>
      {loading ? <p>Loading...</p> : <UserList users={users} />}
    </div>
  );
}
