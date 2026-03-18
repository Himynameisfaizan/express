
import app from "./src/app.js";
import connectToDb from "./src/config/database.js";

connectToDb();
const port = 3000 || process.env.port;

app.listen(port, () => {
  console.log("server is running in port 3000");
});
