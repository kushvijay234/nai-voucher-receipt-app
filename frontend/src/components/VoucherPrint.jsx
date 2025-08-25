// components/PrintableVoucher.jsx
import React, { forwardRef } from "react";

const PrintableVoucher = forwardRef(({ voucher }, ref) => {
  if (!voucher) return null;

  return (
    <div ref={ref} className="p-8 text-black bg-white" style={{ width: "210mm", minHeight: "297mm" }}>
      <h1 className="text-2xl font-bold mb-4">Voucher #{voucher.id}</h1>
      <div className="mb-2">
        <strong>Association:</strong> {voucher.association}
      </div>
      <div className="mb-2">
        <strong>Payee:</strong> {voucher.payee}
      </div>
      <div className="mb-2">
        <strong>Amount:</strong> ₹{Number(voucher.amount).toLocaleString("en-IN")}
      </div>
      <div className="mb-2">
        <strong>Purpose:</strong> {voucher.purpose}
      </div>``
      <div className="mb-2">
        <strong>Date:</strong> {voucher.date}
      </div>
      <div className="mb-6">
        <strong>Approved By:</strong> {voucher.approvedBy}
      </div>
      <footer className="mt-8 text-sm text-gray-600">
        Generated on {new Date().toLocaleString("en-IN")}
      </footer>
    </div>
  );
});

export default PrintableVoucher;