import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, TextField, Container } from "@mui/material";
import { createNote, fetchNotes } from "./noteSlice";
import NoteCard from "./NoteCard";


const NotesPage = () => {
	const dispatch = useDispatch();
	const notes = useSelector((state) => state.notes);

	const [form, setForm] = useState({ title: "", content: "" });

	useEffect(() => {
		dispatch(fetchNotes());
	}, [dispatch]);

	const addNote = () => {
		dispatch(createNote(form))
	};

	return (
		<Container>
			<h2>My Notes</h2>
			<TextField
				label="title"
				fullWidth
				margin="normal"
				onChange={(e) => setForm({ ...form, title: e.target.value })}
			/>
			<TextField
				label="content"
				fullWidth
				margin="normal"
				onChange={(e) => setForm({ ...form, content: e.target.value })}
			/>
			<Button variant="contained" onClick={addNote}>
				Add Note
			</Button>

			{notes.map((note) => (
				<NoteCard key={note._id} note={note} />
			))}
		</Container>
	)
}

export default NotesPage
