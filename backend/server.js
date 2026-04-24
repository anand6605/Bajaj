/**
 * Server Entry Point
 */

const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API endpoint: POST http://localhost:${PORT}/bfhl`);
});
