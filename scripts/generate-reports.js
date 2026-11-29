const { execSync } = require("child_process");

const now = new Date();

const pad = (n) => String(n).padStart(2, "0");

const timestamp =
  `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}` +
  `_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;

const outputDir = `allure-report/${timestamp}`;

console.log(`Génération du rapport : ${outputDir}`);

execSync(`allure generate allure-results --clean -o ${outputDir}`, {
  stdio: "inherit",
});

execSync(`allure open ${outputDir}`, {
  stdio: "inherit",
});
