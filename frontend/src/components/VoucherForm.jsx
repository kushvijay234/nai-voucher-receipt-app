import React from "react";
import { useState } from "react";
import { createVoucher } from "../api.js"; // added .js extension for API module
const initial = {
  association: "Nunchaku Association of India",
  financialYear: "2025-26",
  date: new Date().toISOString().slice(0, 10),
  payee: "",
  amount: "",
  purpose: "",
  approvedBy: "",
};

export default function VoucherForm({ onCreated }) {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleChange = ({ target: { name, value } }) =>
    setForm((p) => ({ ...p, [name]: value }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (!form.payee || !form.amount || !form.purpose || !form.approvedBy) {
        throw new Error("Please fill all required fields");
      }
      const { voucher } = await createVoucher({ ...form });
      onCreated?.(voucher);
      setForm(initial);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 border rounded-md
shadow-sm space-y-3"
    >
      <h2 className="text-xl font-semibold">Create Voucher</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Field
          label="Association Name"
          name="association"
          value={form.association}
          onChange={handleChange}
        />
        <Field
          label="Financial Year"
          name="financialYear"
          value={form.financialYear}
          onChange={handleChange}
        />
        <Field
          label="Voucher Date"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
        />
        <Field
          label="Payee Name"
          name="payee"
          value={form.payee}
          onChange={handleChange}
          required
        />
        <Field
          label="Amount"
          name="amount"
          type="number"
          value={form.amount}
          onChange={handleChange}
          required
        />
        <Field
          label="Purpose"
          name="purpose"
          value={form.purpose}
          onChange={handleChange}
          required
        />
        <Field
          label="Approved By (Treasurer)"
          name="approvedBy"
          value={form.approvedBy}
          onChange={handleChange}
          required
        />
      </div>
      {error && <p className="text-red-600">{error}</p>}
      <button
        disabled={loading}
        className="px-4 py-2 rounded bg-black text-white"
      >
        {loading ? "Saving..." : "Generate Voucher"}
      </button>
    </form>
  );
}
function Field({ label, name, value, onChange, type = "text", required }) {
  return (
    <label className="flex flex-col text-sm">
      <span className="mb-1">
        {label}
        {required ? " *" : ""}
      </span>
      <input
        className="border rounded px-3 py-2"
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        required={required}
      />
    </label>
  );
}
