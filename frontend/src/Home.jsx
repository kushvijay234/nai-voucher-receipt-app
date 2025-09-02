import React from 'react'
import VoucherForm from "./components/VoucherForm.jsx";
import { useState } from "react";

const Home = () => {
  const [justCreated, setJustCreated] = useState(null);

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Voucher Receipt Management System</h1> 
      <VoucherForm onCreated={setJustCreated} />     
    </div>
  )
}

export default Home
