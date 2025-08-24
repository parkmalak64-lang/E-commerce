import { model, Schema } from 'mongoose';

const productSchema = new Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String },
    stock: { type: Number, default: 0 }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

export const productModel = model('Product', productSchema);