import { Router } from "express";
import {
  getGoods,
  getGoodById,
  createGood,
  updateGood,
  deleteGood,
} from "../controllers/goodController.js";

const router = Router();

router.get("/", getGoods);        
router.get("/:id", getGoodById);  
router.post("/", createGood);     
router.put("/:id", updateGood);   
router.delete("/:id", deleteGood); 

export default router;
