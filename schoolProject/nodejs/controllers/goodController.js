import Good from "../models/good.js";

// ✅ Get all goods
export async function getGoods(req, res) {
  try {
    const goods = await Good.find();
    res.json(goods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// ✅ Get single good by ID
export async function getGoodById(req, res) {
  try {
    const good = await Good.findById(req.params.id);
    if (!good) return res.status(404).json({ error: "Good not found" });
    res.json(good);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// ✅ Create new good
export async function createGood(req, res) {
  try {
    const { name, category, price, quantity, description } = req.body;

    if (!name || !category || !price) {
      return res.status(400).json({ error: "Name, category, and price are required" });
    }

    const newGood = new Good({ name, category, price, quantity, description });
    const savedGood = await newGood.save();
    res.status(201).json(savedGood);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// ✅ Update good
export async function updateGood(req, res) {
  try {
    const updatedGood = await Good.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedGood) {
      return res.status(404).json({ error: "Good not found" });
    }

    res.json(updatedGood);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// ✅ Delete good
export async function deleteGood(req, res) {
  try {
    const deletedGood = await Good.findByIdAndDelete(req.params.id);

    if (!deletedGood) {
      return res.status(404).json({ error: "Good not found" });
    }

    res.json({ message: "Good deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
