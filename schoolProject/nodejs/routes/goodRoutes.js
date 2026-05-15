import { Router } from "express";
import {
  getGoods,
  getGoodById,
  createGood,
  updateGood,
  deleteGood,
} from "../controllers/goodController.js";
import { getGoodsStockReport } from "../controllers/goodsReportController.js";
import { auth } from "../middleware/auth.js";

const router = Router();

router.get("/report", auth, getGoodsStockReport);
router.get("/", auth, getGoods);
router.get("/:id", auth, getGoodById);
router.post("/", auth, createGood);
router.put("/:id", auth, updateGood);
router.delete("/:id", auth, deleteGood);

export default router;
