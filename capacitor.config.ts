import type { CapacitorConfig } from "@capacitor/cli";
const config: CapacitorConfig = {
  appId: "com.cybersaathi.app",
  appName: "CyberSaathi",
  webDir: "dist",
  android: { allowMixedContent: false },
  plugins: { SystemBars: { insetsHandling: "css", style: "DARK" } },
};
export default config;
