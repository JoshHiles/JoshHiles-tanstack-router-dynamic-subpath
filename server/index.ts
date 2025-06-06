import express, { json, type Request, type Response } from "express";
import { join, resolve } from "node:path";
import cors from "cors";

const app = express();

app.use(cors({ origin: ["http://localhost:*"] }));
app.use(json());

const basePath = "/subpath/";
// const basePath = "/";
app.use(basePath, express.static(join(__dirname, "./serve")));
app.use(`${basePath}*splat`, (_req: Request, res: Response) => {
	res.sendFile(resolve(__dirname, "./serve/index.html"));
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
	console.log(`Server is running on port http://localhost:${port}${basePath}`);
});
