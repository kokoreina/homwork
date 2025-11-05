// @ts-check
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30000,

  use: {
    headless: false,                       // chạy có giao diện
    screenshot: "only-on-failure",         // hoặc "on"
    video: "retain-on-failure",            // video khi fail
    trace: "on-first-retry",               // xem lại từng step khi fail
  },

  reporter: [
    ["list"],                               // log terminal
    ["html", { open: "never" }],            // tạo HTML report
  ],
});
