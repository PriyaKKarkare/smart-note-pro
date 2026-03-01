import { useDispatch } from "react-redux";
import { loginUser } from "./authSlice";
import { useState } from "react";
import { Button, TextField, Container } from "@mui/material";

const Login = () => {

	const dispatch = useDispatch();
	const [form, setForm] = useState({ email: "", password: "" });

	const handleSubmit = () => {
		dispatch(loginUser(form));
	}
	return (
		<Container>
			<h2>Login</h2>
			<TextField
				label="Email"
				fullWidth
				margin="normal"
				onChange={(e) => setForm({ ...form, email: e.target.value })}
			/>
			<TextField
				label="Password"
				fullWidth
				margin="normal"
				type="password"
				onChange={(e) => setForm({ ...form, password: e.target.value })}
			/>
			<Button fullWidth variant="contained" onClick={handleSubmit}>Login</Button>
		</Container>
	)
}

export default Login
