const { execSync } = require("child_process");
const name = process.env.SFDX_HARDIS_IN_ACCOUNTNAME;
const username = process.env.SFDX_HARDIS_ORG_USERNAME;
if (!name || !username) {
  console.error(`Missing input (${name}) or org (${username})`);
  process.exit(1);
}
execSync(`sf data create record --sobject Account --values "Name=${name}" --target-org ${username} --json`, { stdio: "inherit" });
console.log(JSON.stringify({ accountName: name }));
