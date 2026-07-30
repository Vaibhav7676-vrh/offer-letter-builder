import { useEffect, useState } from "react";
import api from "../api/axios";

export default function OfferHistory() {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const res = await api.get("/offers");
      setOffers(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch offers");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/offers/${id}/status`, {
        status,
      });

      fetchOffers();
    } catch (err) {
      console.error(err);
      alert("Status update failed");
    }
  };

  const downloadPdf = async (id) => {
    try {
      const response = await api.get(
        `/offers/${id}/pdf`,
        {
          responseType: "blob",
        }
      );

      const url = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = document.createElement("a");

      link.href = url;
      link.download = `offer-${id}.pdf`;

      document.body.appendChild(link);

      link.click();

      link.remove();
    } catch (err) {
      console.error(err);
      alert("Download failed");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Offer History</h1>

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
            <th>Candidate</th>
            <th>Template</th>
            <th>Salary</th>
            <th>Status</th>
            <th>Created</th>
            <th>PDF</th>
          </tr>
        </thead>

        <tbody>
          {offers.map((offer) => (
            <tr key={offer.id}>
              <td>{offer.id}</td>

              <td>{offer.candidate_name}</td>

              <td>{offer.template_name}</td>

              <td>{offer.salary}</td>

              <td>
                <select
                  value={offer.status}
                  onChange={(e) =>
                    updateStatus(
                      offer.id,
                      e.target.value
                    )
                  }
                >
                  <option>Draft</option>
                  <option>Sent</option>
                  <option>Accepted</option>
                  <option>Rejected</option>
                </select>
              </td>

              <td>{offer.created_at}</td>

              <td>
                <button
                  onClick={() =>
                    downloadPdf(offer.id)
                  }
                >
                  Download
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}