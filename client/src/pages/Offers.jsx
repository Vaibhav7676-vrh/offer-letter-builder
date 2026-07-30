import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Offers() {
  const [candidates, setCandidates] = useState([]);
  const [templates, setTemplates] = useState([]);

  const [candidateId, setCandidateId] = useState("");
  const [templateId, setTemplateId] = useState("");

  const [generatedHtml, setGeneratedHtml] = useState("");
  const [offerId, setOfferId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [candidateRes, templateRes] = await Promise.all([
        api.get("/candidates"),
        api.get("/templates"),
      ]);

      setCandidates(candidateRes.data);
      setTemplates(templateRes.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load data");
    }
  };

  const generateOffer = async () => {
    if (!candidateId || !templateId) {
      return alert("Please select candidate and template");
    }

    try {
      const res = await api.post("/offers/generate", {
        candidate_id: Number(candidateId),
        template_id: Number(templateId),
      });

      setGeneratedHtml(res.data.generated_html);
      setOfferId(res.data.offerId);

      alert("Offer Generated Successfully");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Generation failed");
    }
  };

  const downloadPdf = async () => {
    try {
      const response = await api.get(`/offers/${offerId}/pdf`, {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = document.createElement("a");

      link.href = url;
      link.download = `offer-${offerId}.pdf`;

      document.body.appendChild(link);
      link.click();

      link.remove();
    } catch (err) {
      console.error(err);
      alert("PDF Download Failed");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Generate Offer Letter</h1>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          maxWidth: 500,
        }}
      >
        <select
          value={candidateId}
          onChange={(e) => setCandidateId(e.target.value)}
        >
          <option value="">Select Candidate</option>

          {candidates.map((candidate) => (
            <option
              key={candidate.id}
              value={candidate.id}
            >
              {candidate.full_name}
            </option>
          ))}
        </select>

        <select
          value={templateId}
          onChange={(e) => setTemplateId(e.target.value)}
        >
          <option value="">Select Template</option>

          {templates.map((template) => (
            <option
              key={template.id}
              value={template.id}
            >
              {template.name}
            </option>
          ))}
        </select>

        <button onClick={generateOffer}>
          Generate Offer
        </button>
      </div>

      {generatedHtml && (
        <>
          <h2 style={{ marginTop: 40 }}>
            Offer Preview
          </h2>

          <div
            style={{
              border: "1px solid gray",
              padding: 20,
              marginTop: 20,
            }}
            dangerouslySetInnerHTML={{
              __html: generatedHtml,
            }}
          />

          <button
            style={{
              marginTop: 20,
              padding: 10,
            }}
            onClick={downloadPdf}
          >
            Download PDF
          </button>
        </>
      )}
    </div>
  );
}