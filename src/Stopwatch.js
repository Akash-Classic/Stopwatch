import React, { useState, useRef } from "react";
import { Box, Button, Typography, Paper, Stack } from "@mui/material";

const Stopwatch = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const startTimeRef = useRef(0);
  const intervalRef = useRef(null);

  const formatTime = (time) => {
    const milliseconds = Math.floor((time % 1000) / 10);
    const seconds = Math.floor((time / 1000) % 60);
    const minutes = Math.floor(time / 60000);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}:${String(milliseconds).padStart(2, "0")}`;
  };

  const startStopwatch = () => {
    if (!isRunning) {
      setIsRunning(true);
      startTimeRef.current = Date.now() - elapsedTime;
      intervalRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startTimeRef.current);
      }, 10); // update every 10ms for smooth display
    }
  };

  const stopStopwatch = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
  };

  const resetStopwatch = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
    setElapsedTime(0);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          borderRadius: 4,
          textAlign: "center",
          width: 300,
          backgroundColor: "#fff",
        }}
      >
        <Typography
          variant="h4"
          sx={{ fontWeight: 700, color: "#1976d2", mb: 3 }}
        >
          Stopwatch
        </Typography>

        <Typography
          variant="h3"
          sx={{
            fontFamily: "monospace",
            mb: 4,
            color: "#0d47a1",
          }}
        >
          {formatTime(elapsedTime)}
        </Typography>

        <Stack direction="row" justifyContent="center" spacing={2}>
          <Button
            variant="contained"
            color="primary"
            onClick={startStopwatch}
            disabled={isRunning}
          >
            Start
          </Button>
          <Button
            variant="contained"
            color="secondary"
            onClick={stopStopwatch}
            disabled={!isRunning}
          >
            Stop
          </Button>
          <Button variant="outlined" color="error" onClick={resetStopwatch}>
            Reset
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};

export default Stopwatch;
