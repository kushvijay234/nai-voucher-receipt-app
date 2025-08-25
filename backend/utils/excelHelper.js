import * as fs from "fs";
import * as path from "path";
import  XLSX from "xlsx";
 // changed to namespace import for XLSX
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, "../data");
const filePath = path.join(dataDir, "vouchers.xlsx");
const sheetName = "Vouchers";

function ensureFile() {
  try {
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
    if (!fs.existsSync(filePath)) {
      const wb = XLSX.utils.book_new();
      const ws = XLSX.utils.json_to_sheet([]);
      XLSX.utils.book_append_sheet(wb, ws, sheetName);
      XLSX.writeFile(wb, filePath);
    }
  } catch (error) {
    console.error("Error in ensureFile:", error);
    throw error;
  }
}

export function readAllVouchers() {
  ensureFile();
  const wb = XLSX.readFile(filePath);
  const ws = wb.Sheets[sheetName];
  if (!ws) return [];
  const data = XLSX.utils.sheet_to_json(ws, { defval: "" });
  return data;
}

export function saveVoucherToExcel(voucher) {
  ensureFile();
  const wb = XLSX.readFile(filePath);
  const ws = wb.Sheets[sheetName];
  const data = ws ? XLSX.utils.sheet_to_json(ws, { defval: "" }) : [];
  data.push(voucher);

  const newWs = XLSX.utils.json_to_sheet(data);
  wb.Sheets[sheetName] = newWs;
  if (!wb.SheetNames.includes(sheetName)) wb.SheetNames.push(sheetName);
  XLSX.writeFile(wb, filePath);
}
