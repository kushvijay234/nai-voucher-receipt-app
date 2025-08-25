import crypto from "crypto";
import { saveVoucherToExcel, readAllVouchers } from "../utils/excelHelper.js";

export const createVoucher = (req, res) => {
  try {
    const {
      association,
      financialYear,
      date, // ISO or dd-mm-yy; stored as string
      payee,
      amount, // number or string
      purpose,
      approvedBy,
    } = req.body;

    const voucher = {
      id: crypto.randomUUID(),
      association,
      financialYear,
      date,
      payee,
      amount: Number(amount),
      purpose,
      approvedBy,
      createdAt: new Date().toISOString(),
    };
    saveVoucherToExcel(voucher);
    return res.status(201).json({ message: "Voucher created", voucher });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

export const getVouchers = (_req, res) => {
  try {
    const vouchers = readAllVouchers();
    return res.json(vouchers);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
