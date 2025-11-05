// MUI
import { createTheme, ThemeProvider } from "@mui/material";

// REACT
import { useEffect } from "react";
import "./App.css";
import Card from "./components/card";



const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <Card />
    </ThemeProvider>
  );
}
