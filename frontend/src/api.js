const BASE = import.meta.env.VITE_API_URL ;

export const createVoucher = async (payload) => {
  const res = await fetch(`${BASE}/api/vouchers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to create voucher");
  const data = await res.json();
  return data;
};
export const fetchVouchers = async () => {
  const res = await fetch(`${BASE}/api/vouchers`);
  if (!res.ok) throw new Error("Failed to fetch vouchers");
  const data = await res.json();
  return data;
};
