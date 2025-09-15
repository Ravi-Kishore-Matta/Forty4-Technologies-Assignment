import { useNavigate } from "react-router-dom";
import API from "../utils/api";
import UserForm from "../components/UserForm";

export default function CreateUser(){
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await API.post("/users", data);
      navigate("/");
    } catch (err) {
      alert(err?.response?.data?.message || "Create failed");
    }
  };

  return (
    <div>
      <h2>Create User</h2>
      <UserForm onSubmit={onSubmit} />
    </div>
  );
}
