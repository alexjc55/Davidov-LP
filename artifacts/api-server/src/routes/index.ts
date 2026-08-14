import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contentRouter from "./content";
import projectsRouter from "./projects";
import leadsRouter from "./leads";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/content", contentRouter);
router.use("/projects", projectsRouter);
router.use("/leads", leadsRouter);

export default router;
