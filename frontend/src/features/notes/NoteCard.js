import { Card, CardContent, Typography, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import { deleteNote } from "./noteSlice";

export default function NoteCard({ note }) {
	const dispatch = useDispatch();
	return (
		<Card>
			<CardContent>
				<Typography variant="h5">{note.title}</Typography>
				<Typography >{note.content}</Typography>
				<Button color="error"
					onClick={() => dispatch(deleteNote(note._id))}>
					Delete
				</Button>
			</CardContent>
		</Card>
	)
}

