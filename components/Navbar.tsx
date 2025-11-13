"use client";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../redux/store";
import { logout } from "../redux/slices/authSlice";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { currentUser } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logout());
    router.push("/auth/login");
  };

  return (
    <AppBar position="static" sx={{ mb: 3 }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Music App
        </Typography>

        {currentUser ? (
          <Box>
            <Typography sx={{ mr: 2, display: "inline-block" }}>
              {currentUser.name}
            </Typography>

            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        ) : (
          <Button color="inherit" onClick={() => router.push("/auth/login")}>
            Login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}
