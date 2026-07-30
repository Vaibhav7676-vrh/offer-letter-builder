import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Templates() {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    body_html: "",
    placeholders_json: "",
  });

  const fetchTemplates = async () => {
    try {
      const res = await api.get("/templates");
      setTemplates(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch templates");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/templates", {
        name: form.name,
        body_html: form.body_html,
        placeholders_json: form.placeholders_json
          ? form.placeholders_json.split(",")
          : [],
      });

      alert("Template Added!");

      setForm({
        name: "",
        body_html: "",
        placeholders_json: "",
      });

      fetchTemplates();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error");
    }
  };

  if (loading) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "40px" }}>
      <h1>Templates</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginBottom: "40px",
        }}
      >
        <input
          name="name"
          placeholder="Template Name"
          value={form.name}
          onChange={handleChange}
        />

        <textarea
          name="body_html"
          placeholder="Paste HTML Template Here"
          rows={10}
          value={form.body_html}
          onChange={handleChange}
        />

        <input
          name="placeholders_json"
          placeholder="candidate_name,designation,salary"
          value={form.placeholders_json}
          onChange={handleChange}
        />

        <button>Add Template</button>
      </form>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Version</th>
            <th>Created</th>
          </tr>
        </thead>

        <tbody>
          {templates.map((template) => (
            <tr key={template.id}>
              <td>{template.id}</td>
              <td>{template.name}</td>
              <td>{template.version}</td>
              <td>{template.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}