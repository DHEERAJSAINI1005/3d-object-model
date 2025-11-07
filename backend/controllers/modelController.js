import Model3D from "../models/Model3D.js";

// Upload model
export const uploadModel = async (req, res) => {
  console.log("📥 Incoming upload:", req.body);

  try {
    // Parse camera data if provided
    const cameraPosition = req.body.cameraPosition ? JSON.parse(req.body.cameraPosition) : null;
    const cameraTarget = req.body.cameraTarget ? JSON.parse(req.body.cameraTarget) : null;


    // Construct file URL using BASE_URL from .env
    const fileUrl = `${process.env.BASE_URL}/uploads/${req.file.filename}`;

    // Create and save the model
    const model = new Model3D({
      name: req.body.name,
      fileName: req.file.originalname,
      filePath: `/uploads/${req.file.filename}`,
      fileUrl,
      cameraPosition,
      cameraTarget,
    });

    await model.save();

    res.json({ success: true, model });
  } catch (err) {
    console.error("❌ Upload error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all models
export const getAllModels = async (req, res) => {
  try {
    const models = await Model3D.find().sort({ _id: -1 });
    res.json(models);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update model (name, file, camera)
export const updateModel = async (req, res) => {
  try {
    const updateData = { name: req.body.name };

    if (req.file) {
      updateData.fileName = req.file.originalname;
      updateData.filePath = `/uploads/${req.file.filename}`;
    }

    if (req.body.cameraPosition && req.body.cameraTarget) {
      updateData.cameraPosition = JSON.parse(req.body.cameraPosition);
      updateData.cameraTarget = JSON.parse(req.body.cameraTarget);
    }

    const updated = await Model3D.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json({ success: true, model: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete model
export const deleteModel = async (req, res) => {
  try {
    await Model3D.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
