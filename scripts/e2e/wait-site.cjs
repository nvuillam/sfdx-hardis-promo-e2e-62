const { execSync } = require("child_process");
const siteName = process.argv[2];
const deadline = Date.now() + 15 * 60 * 1000;
while (Date.now() < deadline) {
  const out = execSync(`sf data query --query "SELECT Id, Status FROM Network WHERE Name = '${siteName}'" --json`, { encoding: "utf8" });
  const records = JSON.parse(out).result.records || [];
  if (records.length > 0) {
    console.log(`Site ${siteName} exists (${records[0].Status})`);
    // The site keeps building for a short while after its Network record appears
    execSync(process.platform === "win32" ? "ping -n 31 127.0.0.1 >NUL" : "sleep 30");
    process.exit(0);
  }
  execSync(process.platform === "win32" ? "ping -n 16 127.0.0.1 >NUL" : "sleep 15");
}
console.error(`Site ${siteName} not created after 15 minutes`);
process.exit(1);
