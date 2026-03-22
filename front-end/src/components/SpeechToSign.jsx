
import React, { useState } from "react";
import axios from "axios";

const SignToSpeech = () => {

  const [status, setStatus] = useState("Not Recording");
  const [videoUrl, setVideoUrl] = useState("");

  // Start recording
  const startRecording = async () => {
    try {
      const response = await axios.post("http://127.0.0.1:5000/start_recording");

      if (response.data.status === "recording started") {
        setStatus("Recording...");
      } else {
        alert("Recording already in progress.");
      }

    } catch (error) {
      console.error("Start recording error:", error);
      alert("Failed to start recording.");
    }
  };

  // Stop recording
  const stopRecording = async () => {
    try {
      const response = await axios.post("http://127.0.0.1:5000/stop_recording");

      if (response.data.status === "recording stopped") {
        setStatus("Recording Stopped");
      } else {
        alert("Recording not in progress.");
      }

    } catch (error) {
      console.error("Stop recording error:", error);
      alert("Failed to stop recording.");
    }
  };

  // Convert speech to sign language video
  const convertToSignLanguage = async () => {

    setStatus("Converting...");

    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/perform_conversion"
      );

      console.log("Backend Response:", response.data);

      if (response.data.status === "success") {

        setStatus("Conversion Completed");

        // Force browser refresh to avoid caching
        const newVideoUrl =
          response.data.video_url + "?cache=" + new Date().getTime();

        setVideoUrl(newVideoUrl);

      } else {

        setStatus("Conversion Failed");
        alert("Conversion failed: " + (response.data.message || "Unknown error"));

      }

    } catch (error) {

      console.error("Conversion error:", error);
      setStatus("Conversion Failed");
      alert("Failed to convert speech.");

    }
  };

  return (

    <div
      className="home-container"
      style={{
        height: "100vh",
        overflowY: "auto",
        padding: "30px",
        fontFamily: "Arial"
      }}
    >

      <h1 className="main-title">Sign Language Translator</h1>

      <h3>Status: {status}</h3>

      <div
        className="boxes-wrapper"
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px"
        }}
      >

        <div
          className="big-box"
          onClick={startRecording}
          style={{ cursor: "pointer" }}
        >
          <div className="small-box">🎤</div>
          <h2>Start Recording</h2>
        </div>

        <div
          className="big-box"
          onClick={stopRecording}
          style={{ cursor: "pointer" }}
        >
          <div className="small-box">🛑</div>
          <h2>Stop Recording</h2>
        </div>

        <div
          className="big-box"
          onClick={convertToSignLanguage}
          style={{ cursor: "pointer" }}
        >
          <div className="small-box">💬</div>
          <h2>Convert to Sign Language</h2>
        </div>

      </div>

      {videoUrl && (

        <div style={{ marginTop: "40px" }}>

          <h2>Generated Sign Video</h2>

          <video
            key={videoUrl}
            width="600"
            controls
            style={{ maxWidth: "100%" }}
          >
            <source src={videoUrl} type="video/mp4" />
          </video>

        </div>

      )}

    </div>
  );
};

export default SignToSpeech;

