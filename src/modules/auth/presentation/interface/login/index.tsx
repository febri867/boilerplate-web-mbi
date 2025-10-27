import { useState } from "react";
import {
    Box,
    Button,
    TextField,
    Typography,
    InputAdornment,
    IconButton,
    Paper,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import useHooks from "@/modules/auth/presentation/interface/login/hooks.js";

export default function LoginForm() {
    const{  handleSubmit,
        values,
        handleChange,
        showPassword,
        setShowPassword} = useHooks()

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: (theme) => theme.palette.primary.main,
                backgroundImage: "url('src/shared/ui-kit/image/bg_may.png')",
                backgroundRepeat: "repeat",
                backgroundSize: "auto",
                backgroundPosition: "center center",
                px: 2,
            }}
        >
            <Paper
                elevation={4}
                sx={{
                    p: { xs: 3, sm: 4 },
                    width: "100%",
                    maxWidth: 400,
                    borderRadius: 3,
                }}
            >
                <Box textAlign="center" mb={3}>
                    <Box
                        component="img"
                        src="/src/shared/ui-kit/image/maybank-logo-yellow.png"
                        alt="Hero banner"
                        sx={{
                            width: "200px",
                            height: "auto",
                            objectFit: "cover",
                        }}
                    />
                    <Typography variant="h5" fontWeight={600}>
                        Sign In
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Please enter your username and password
                    </Typography>
                </Box>

                <form onSubmit={handleSubmit}>
                    <TextField
                        label="Username"
                        variant="outlined"
                        fullWidth
                        required
                        value={values.username}
                        onChange={handleChange("username")}
                        margin="normal"
                    />

                    <TextField
                        label="Password"
                        type={showPassword ? "text" : "password"}
                        variant="outlined"
                        fullWidth
                        required
                        value={values.password}
                        onChange={handleChange("password")}
                        margin="normal"
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        onClick={() => setShowPassword(!showPassword)}
                                        edge="end"
                                    >
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        size="large"
                        sx={{
                            mt: 3,
                            color: "black",
                            borderRadius: 2,
                            textTransform: "none",
                            fontWeight: 600,
                        }}
                    >
                        Login
                    </Button>
                </form>
            </Paper>
        </Box>
    );
}
