import mongoose, { model, Schema } from 'mongoose';

const cartSchema = new Schema(
  {
    user: {
      type: mongoose.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    items: [
      {
        product: {
          type: mongoose.Types.ObjectId,
          ref: 'Product',
          required: true
        },
        quantity: {
          type: Number,
          required: true,
          default: 1
        }
      }
    ]
  },
  {
    timestamps: true,
    versionKey: false
  }
);

export const cartModel = model('Cart', cartSchema);