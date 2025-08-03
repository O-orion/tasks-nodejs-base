import { Router } from "express";
import taskRouter from './taskRouter';

const router = Router();

router.use('/api', taskRouter);

export default router;

