import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [
    {
      item: { type: mongoose.Schema.Types.ObjectId, ref: "Item", required: true },
      quantity: { type: Number, default: 1 },
    },
  ],
  totalPrice: { type: Number, default: 0 },
});

// Method to calculate total
cartSchema.methods.calculateTotal = async function () {
  await this.populate("items.item");
  this.totalPrice = this.items.reduce(
    (sum, i) => sum + (i.item?.price || 0) * i.quantity,
    0
  );
  return this.totalPrice;
};

export default mongoose.model("Cart", cartSchema);
