import React from "react";
import VoucherForm from "./components/VoucherForm.jsx";
import VoucherList from "./components/VoucherList.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx"; // added ErrorBoundary
import { useState } from "react";

export default function App() {
  const [justCreated, setJustCreated] = useState(null);
  
  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">NAI Voucher Receipt System</h1>
      <VoucherForm onCreated={setJustCreated} />
      <ErrorBoundary>
        <VoucherList key={justCreated?.id || "list"} />
      </ErrorBoundary>
    </div>
  );
}
