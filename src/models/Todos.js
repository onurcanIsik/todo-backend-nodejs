const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
    userId: {type: mongoose.Schema.Types.ObjectId, ref: "User", index: true},
    title: {type:String, required:true, trim: true},
    description: {type:String, required:false, trim: true}
}, {
    timestamps: true,
});

module.exports = mongoose.model("Todo", todoSchema);
