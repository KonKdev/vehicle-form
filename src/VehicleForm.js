import React, { useState } from "react";
import html2pdf from "html2pdf.js";
import "./VehicleForm.css"; // import the styles

export default function VehicleForm() {
  const [formData, setFormData] = useState({
    make: "",
    model: "",
    year: "",
    vin: "",
    cc: "",
    owner: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePDF = () => {
    const element = document.getElementById("vehicle-pdf");
    const opt = {
      margin: [10, 10, 10, 10], // top/right/bottom/left (px)
      filename: "vehicle-info.pdf",
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
    };
    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="vf-container">
      <div className="vf-form">
        <h1 className="vf-title">Vehicle Info</h1>

        <div className="vf-row">
          <label>Make
            <input name="make" value={formData.make} onChange={handleChange} />
          </label>

          <label>Model
            <input name="model" value={formData.model} onChange={handleChange} />
          </label>
        </div>

        <div className="vf-row">
          <label>Year
            <input name="year" value={formData.year} onChange={handleChange} />
          </label>

          <label>VIN
            <input name="vin" value={formData.vin} onChange={handleChange} />
          </label>
        </div>

        <div className="vf-row">
          <label>Engine CC
            <input name="cc" value={formData.cc} onChange={handleChange} />
          </label>

          <label>Owner
            <input name="owner" value={formData.owner} onChange={handleChange} />
          </label>
        </div>

        <div className="vf-actions">
          <button className="vf-btn vf-btn-primary" onClick={handlePDF}>Generate PDF</button>
          <button className="vf-btn" onClick={() => window.print()}>Browser Print</button>
        </div>
      </div>

      <div id="vehicle-pdf" className="vf-preview">
        <div className="vf-header">
          <div className="vf-logo">LOGO</div>
          <div className="vf-doc-title">Vehicle Report</div>
        </div>

        <div className="vf-info">
          <div className="vf-info-row"><span className="label">Make</span><span>{formData.make || "—"}</span></div>
          <div className="vf-info-row"><span className="label">Model</span><span>{formData.model || "—"}</span></div>
          <div className="vf-info-row"><span className="label">Year</span><span>{formData.year || "—"}</span></div>
          <div className="vf-info-row"><span className="label">VIN</span><span>{formData.vin || "—"}</span></div>
          <div className="vf-info-row"><span className="label">Engine CC</span><span>{formData.cc || "—"}</span></div>
          <div className="vf-info-row"><span className="label">Owner</span><span>{formData.owner || "—"}</span></div>
        </div>

        <div className="vf-footer">
          <div>Generated: {new Date().toLocaleString()}</div>
          <div className="small">Signature: ________________________</div>
        </div>
      </div>
    </div>
  );
}
