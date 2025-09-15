import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../utils/api";

export default function UserDetails(){
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    API.get(`/users/${id}`).then(res => setUser(res.data)).catch(()=>alert("Failed to load"));
  }, [id]);

  if (!user) return <p>Loading...</p>;
  return (
    <div className="card">
      <h2>{user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Company:</strong> {user.company}</p>
      <p><strong>Address:</strong> {user.street}, {user.city}, {user.zip}</p>
      <p><strong>Geo:</strong> {user.lat}, {user.lng}</p>
      <div style={{marginTop:10}}>
        <Link to={`/edit/${id}`} className="btn">Edit</Link>
      </div>
    </div>
  );
}
