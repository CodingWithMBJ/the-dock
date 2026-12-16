import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react(), {
    name: "credential-test-fixtures",
    enforce: "pre",
    transform(code, id) {
      if (!id.split("?")[0].endsWith("/src/features/about/data/credentials.ts")) return;
      return code + `\nfor (const credential of credentials) {
        delete credential.certificate;
        delete credential.verificationUrl;
        delete credential.credentialId;
        delete credential.skills;
        if (credential.id === "coding-temple") {
          credential.certificate = { kind: "image", src: "/__credential-fixtures/image.svg" };
          credential.verificationUrl = "https://example.invalid/verify-test";
          credential.credentialId = "TEST-001";
          credential.skills = ["Fixture skill"];
        } else if (credential.id === "meta") {
          credential.certificate = { kind: "pdf", src: "/__credential-fixtures/sample.pdf" };
        }
      }\n`;
    },
  }],
});
