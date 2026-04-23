import { Router } from "express";
import { createVolunteer, listVolunteers } from "../controllers/volunteerController.js";

const router = Router();

router.get("/", listVolunteers);
router.post("/", createVolunteer);

export default router;
