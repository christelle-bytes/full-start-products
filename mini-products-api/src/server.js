import app from "./app.js";

import { connectDb } from "./db/connect.js";

await connectDb()


const PORT =process.env.PORT ?? 4000
app.listen(PORT, () => {
    console.log(`server express démarré : http://lacolhost: ${PORT}`);

})