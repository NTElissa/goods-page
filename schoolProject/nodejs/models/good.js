import { Schema, model } from "mongoose";

const goodSchema = new Schema(
  {
    name: { type: String, required: true },       
    category: { type: String, required: true },   
    price: { type: Number, required: true },      
    quantity: { type: Number, default: 0 },       
    description: { type: String },                
    inStock: { type: Boolean, default: true },    
  },
  { timestamps: true } // adds createdAt, updatedAt
);

const Good = model("Good", goodSchema);

export default Good;
