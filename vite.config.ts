import tailwind from "@tailwindcss/vite";
import vercel from "./vercel.json" with {type:"json"};
// This branch can only build the internal preview. A reviewed edition needs a separate review process.
const privatePreview =
  process.env.VERCEL === "1" &&
  process.env.VERCEL_ENV === "preview" &&
  process.env.SAFE_KIDS_EDITION === "private-preview" &&
  /^[a-f0-9]{64}$/.test(process.env.PREVIEW_KEY_SHA256 ?? "");
if (
  !privatePreview &&
  (process.env.VERCEL === "1" ||
    (process.env.SAFE_KIDS_EDITION ?? "research-preview") !==
      "research-preview")
)
  throw Error(
    "Chưa có hồ sơ kiểm duyệt hợp lệ. Chỉ cho phép bản nghiên cứu nội bộ.",
  );
const headers = Object.fromEntries(
  vercel.headers[0].headers.map(({ key, value }) => [key, value]),
);
export default {
  build: { outDir: privatePreview ? "private-web" : "dist" },
  plugins: [tailwind()],
  preview: { headers },
};

