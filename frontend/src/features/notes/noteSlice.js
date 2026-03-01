import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchNotes = createAsyncThunk(
	"notes/fetch",
	async () => {
		const res = await api.get("/notes");
		return res.data;
	}
);

export const createNote = createAsyncThunk(
	"notes/create",
	async (data) => {
		const res = await api.post("/notes", data);
		console.log(res, "res");

		return res.data;
	}
);

export const deleteNote = createAsyncThunk(
	"notes/delete",
	async (id) => {
		await api.delete(`/notes/${id}`);
		return id;
	}
);

const noteSlice = createSlice({
	name: "notes",
	initialState: [],
	reducers: {},
	extraReducers: (builder) => {
		builder.addCase(fetchNotes.fulfilled, (state, action) => {
			return action.payload;
		})
			.addCase(createNote.fulfilled, (state, action) => {
				state.push(action.payload);
			})
			.addCase(deleteNote.fulfilled, (state, action) => {
				return state.filter(note => note._id !== action.payload);
			});
	},
});

export default noteSlice.reducer;