import { useDispatch } from "react-redux";
import { registerUser } from "./authSlice";
import { useState } from "react";
import {
	Button,
	TextField,
	Container,
	Typography,
	Paper,
	Box
} from "@mui/material";

export default function Register() {
	const dispatch = useDispatch();

	const [form, setForm] = useState({
		username: "",
		email: "",
		password: "",
	});

	const handleSubmit = (e) => {
		e.preventDefault();
		dispatch(registerUser(form));
	};

	return (
		<Container maxWidth="sm">
			<Paper elevation={4} sx={{ padding: 4, marginTop: 8 }}>
				<Typography variant="h4" align="center" gutterBottom>
					Create Account
				</Typography>

				<Box component="form" onSubmit={handleSubmit}>
					<TextField
						fullWidth
						margin="normal"
						label="Username"
						value={form.username}
						onChange={(e) =>
							setForm({ ...form, username: e.target.value })
						}
					/>

					<TextField
						fullWidth
						margin="normal"
						label="Email"
						type="email"
						value={form.email}
						onChange={(e) =>
							setForm({ ...form, email: e.target.value })
						}
					/>

					<TextField
						fullWidth
						margin="normal"
						label="Password"
						type="password"
						value={form.password}
						onChange={(e) =>
							setForm({ ...form, password: e.target.value })
						}
					/>

					<Button
						type="submit"
						fullWidth
						variant="contained"
						sx={{ marginTop: 2 }}
					>
						Register
					</Button>
				</Box>
			</Paper>
		</Container>
	);
}