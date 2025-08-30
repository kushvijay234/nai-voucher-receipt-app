// components/VoucherList.jsx
import React, { useEffect, useRef, useState } from "react";
import { fetchVouchers } from "../api";
import { useReactToPrint } from "react-to-print";
import VoucherPrint from "../components/VoucherPrint";

export default function VoucherList() {
  const [vouchers, setVouchers] = useState([]);
  const [selected, setSelected] = useState(null);
  const contentRef = useRef(null);

  // State and refs to handle the promise from onBeforePrint
  const [isPrinting, setIsPrinting] = useState(false);
  const promiseResolveRef = useRef(null);

  // When isPrinting gets set to true, resolve the promise to let printing proceed
  useEffect(() => {
    if (isPrinting && promiseResolveRef.current) {
      promiseResolveRef.current();
    }
  }, [isPrinting]);

  // Fetch vouchers on mount
  useEffect(() => {
    fetchVouchers().then(setVouchers);
  }, []);

  // Configure react-to-print using the official structure
  const handlePrint = useReactToPrint({
    contentRef, // pass the ref directly (it must be a ref object)
    onBeforePrint: () =>
      new Promise((resolve) => {
        promiseResolveRef.current = resolve;
        setIsPrinting(true);
      }),
    onAfterPrint: () => {
      promiseResolveRef.current = null;
      setIsPrinting(false);
      // Optionally reset selected voucher after printing
      setSelected(null);
    },
    documentTitle: selected ? `Voucher-${selected.id}` : "Voucher",
  });

  // Print button handler: set the voucher and trigger printing.
  const onPrintClick = (voucher) => {
    setSelected(voucher);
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
      <div style={{ display: "block" }}>
        <VoucherPrint ref={contentRef} voucher={selected} />
      </div>
    </div>
  );
}