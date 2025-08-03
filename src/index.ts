import express from 'express';
import indexRouter from './routes/indexRouter';

const app = express();
const PORT = 9090;

app.use(express.json());
app.use(indexRouter);

app.listen(PORT, () => {
    console.log(`Serve on port: localhost:${PORT}`);
})
