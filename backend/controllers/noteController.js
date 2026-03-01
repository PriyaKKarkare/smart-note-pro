const Note = require("../models/Note");

exports.createNote = async (req, res) => {
	const note = await Note.create({
		userId: req.user.id,
		title: req.body.title,
		content: req.body.content,
	})
	res.json(note);
};

exports.getNotes = async (req, res) => {
	const notes = await Note.find({ userId: req.user.id });
	res.json(notes);
}

exports.deleteNote = async (req, res) => {
	Note.findByIdAndDelete(req.params.id);
	res.json("Note Deleted");
}