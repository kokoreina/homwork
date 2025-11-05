import { test, expect } from "@playwright/test";
import * as XLSX from "xlsx";

const wb = XLSX.readFile("tests/data/testcases.xlsx");
const sheet = wb.Sheets[wb.SheetNames[0]];
const raw = XLSX.utils.sheet_to_json(sheet, { defval: "" });

const data = raw.map((row, idx) => {
  console.log(`Raw Row${idx + 1}:`, row);
  return {
    category: row["Category"] || row["__EMPTY_1"] || "",
    item: row["Item"] || row["__EMPTY_2"] || "",
    amount: row["Amount"] || row["__EMPTY_3"] || "",
    expected: row["Expected"] || row["__EMPTY_4"] || "",
  };
});

const appUrl = "http://127.0.0.1:5500/index.html";

function logRow(idx, row) {
  console.log(
    `TC${idx + 1} -> category="${row.category}" | item="${row.item}" | amount="${row.amount}" | expected="${row.expected}"`
  );
}

test.describe("Expense Manager - Data Driven From Excel (with logging)", () => {

  data.forEach((row, index) => {
    test(`TC${index + 1}`, async ({ page }) => {

      logRow(index, row);
      await page.goto(appUrl);
      await page.reload();

      console.log(`[Step] Fill category: "${row.category}"`);
      await page.fill("#categoryName", String(row.category ?? ""));
      await page.click("#btnAddCategory");

      // ✅ Only fill item if category is valid
      if (row.category && (row.item || row.amount)) {
        console.log(`[Step] Fill item: "${row.item}"`);
        await page.fill(".itemName0", String(row.item ?? ""));

        console.log(`[Step] Fill amount: "${row.amount}"`);
        await page.fill(".itemAmount0", String(row.amount ?? ""));

        await page.click(".btnAddItem");
      }

      console.log(`[Check] expected: "${row.expected}"`);

      // ✅ Simple assertion rules 
      const lower = String(row.expected).toLowerCase();

      if (lower.includes("category")) {
        await expect(page.locator("body")).toContainText(/category/i);
      } else if (lower.includes("item")) {
        await expect(page.locator("body")).toContainText(/item/i);
      } else if (lower.includes("amount")) {
        await expect(page.locator("body")).toContainText(/amount|valid/i);
      } else if (lower.includes("success")) {
        await expect(page.locator("#categories")).toContainText(String(row.category));
      } else {
        console.log("[Warn] No assert rule matched, skip assert.");
      }

    });
  });
});
