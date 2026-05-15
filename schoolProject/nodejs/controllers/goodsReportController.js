import Good from "../models/good.js";

export async function getGoodsStockReport(req, res) {
  try {
    const totalGoods = await Good.countDocuments();
    const inStockGoods = await Good.countDocuments({ quantity: { $gt: 0 } });
    const outOfStockGoods = await Good.countDocuments({ quantity: { $lte: 0 } });

    const report = {
      totalGoods,
      inStockGoods,
      outOfStockGoods,
      message: "Basic stock report for goods",
    };

    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
