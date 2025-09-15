import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../utils/api";
import UserForm from "../components/UserForm";

export default function EditUser(){
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState(null);

  useEffect(() => {
    API.get(`/users/${id}`).then(res => setInitial(res.data)).catch(()=>alert("Failed to load"));
  }, [id]);

  const onSubmit = async (data) => {
    try {
      await API.put(`/users/${id}`, data);
      navigate("/");
    } catch (err) {
      alert(err?.response?.data?.message || "Update failed");
    }
  };

  if (!initial) return <p>Loading...</p>;
  return (
    <div>
      <h2>Edit User</h2>
      <UserForm initial={initial} onSubmit={onSubmit} />
    </div>
  );
}
