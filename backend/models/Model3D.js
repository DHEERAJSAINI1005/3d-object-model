import mongoose from "mongoose";

const model3DSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    fileName: { type: String, required: true },
    filePath: { type: String, required: true },
    cameraPosition: { type: Object, default: null },
    cameraTarget: { type: Object, default: null },
  },
  { timestamps: true }
);

export default mongoose.model("Model3D", model3DSchema);
