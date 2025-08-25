// components/VoucherList.jsx
import React, { useEffect, useRef, useState } from "react";
import { fetchVouchers } from "../api";
import { useReactToPrint } from "react-to-print";
import PrintableVoucher from "../components/VoucherPrint";

export default function VoucherList() {
  const [vouchers, setVouchers] = useState([]);
  const [selected, setSelected] = useState(null);
  const contentRef = useRef(null);
  const selectedVoucherRef = useRef(null);

  useEffect(() => {
    fetchVouchers().then(setVouchers);
  }, []);

  const handlePrint = useReactToPrint({
    content: () => contentRef.current,
    onBeforeGetContent: () =>
      new Promise((resolve) => {
        setSelected(selectedVoucherRef.current);
        setTimeout(resolve, 100);
      }),
    onAfterPrint: () => setSelected(null),
    documentTitle: selected
      ? `Voucher-${selected.id}`
      : "Voucher",
  });

  const onPrintClick = (voucher) => {
    selectedVoucherRef.current = voucher;
    handlePrint();
  };

  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-4">All Vouchers</h2>
      <div className="overflow-auto mb-8">
        <table className="min-w-full border">
          <thead>
            <tr className="bg-gray-100">
              {[
                "ID",
                "Association",
                "Payee",
                "Amount",
                "Purpose",
                "Date",
                "Approved By",
                "Actions",
              ].map((h) => (
                <th key={h} className="border px-2 py-1 text-left">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {vouchers.map((v) => (
              <tr key={v.id}>
                <td className="border px-2 py-1">{v.id}</td>
                <td className="border px-2 py-1">{v.association}</td>
                <td className="border px-2 py-1">{v.payee}</td>
                <td className="border px-2 py-1">
                  ₹{Number(v.amount).toLocaleString("en-IN")}
                </td>
                <td className="border px-2 py-1">{v.purpose}</td>
                <td className="border px-2 py-1">{v.date}</td>
                <td className="border px-2 py-1">{v.approvedBy}</td>
                <td className="border px-2 py-1">
                  <button
                    className="px-3 py-1 rounded bg-black text-white hover:bg-gray-800"
                    onClick={() => onPrintClick(v)}
                  >
                    Print
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Hidden printable area */}
      <div style={{ display: "none" }}>
        <PrintableVoucher ref={contentRef} voucher={selected} />
      </div>
    </div>
  );
}