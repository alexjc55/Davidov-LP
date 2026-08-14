import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contentRouter from "./content";
import projectsRouter from "./projects";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/content", contentRouter);
router.use("/projects", projectsRouter);

export default router;
