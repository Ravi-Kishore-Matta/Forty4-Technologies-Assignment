import { useState } from "react";

export default function UserForm({ initial = {}, onSubmit }) {
  const [form, setForm] = useState({
    name: initial.name || "",
    email: initial.email || "",
    phone: initial.phone || "",
    company: initial.company || "",
    street: initial.street || "",
    city: initial.city || "",
    zip: initial.zip || "",
    lat: initial.lat || "",
    lng: initial.lng || ""
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name) e.name = "Name is required";
    if (!form.email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Email is invalid";
    if (!form.phone) e.phone = "Phone is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handle = (k) => (ev) => setForm({...form, [k]: ev.target.value});

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <form onSubmit={submit} className="card">
      <label>Name
        <input value={form.name} onChange={handle("name")} />
        {errors.name && <small className="err">{errors.name}</small>}
      </label>
      <label>Email
        <input value={form.email} onChange={handle("email")} />
        {errors.email && <small className="err">{errors.email}</small>}
      </label>
      <label>Phone
        <input value={form.phone} onChange={handle("phone")} />
        {errors.phone && <small className="err">{errors.phone}</small>}
      </label>
      <label>Company
        <input value={form.company} onChange={handle("company")} />
      </label>
      <fieldset>
        <legend>Address</legend>
        <label>Street <input value={form.street} onChange={handle("street")} /></label>
        <label>City <input value={form.city} onChange={handle("city")} /></label>
        <label>Zip <input value={form.zip} onChange={handle("zip")} /></label>
        <label>Lat <input value={form.lat} onChange={handle("lat")} /></label>
        <label>Lng <input value={form.lng} onChange={handle("lng")} /></label>
      </fieldset>
      <div style={{display:'flex', gap:8, marginTop:8}}>
        <button type="submit" className="btn">Save</button>
      </div>
    </form>
  );
}
