import React, { useState } from 'react';
import './VideoCall.css';

const VideoCall = ({
  myUserId,
  calling,
  cancelCall,
  stream,
  userVideoRef,
  isCallAccepted,
  videoRef,
  LeaveCall,
  shareScreen,
}) => {
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [userName, setUserName] = useState('');

  const ToggleVideo = () => {
    stream.getVideoTracks()[0].enabled = isVideoMuted;
    setIsVideoMuted(!isVideoMuted);
  };

  const ToggleAudio = () => {
    stream.getAudioTracks()[0].enabled = isAudioMuted;
    setIsAudioMuted(!isAudioMuted);
  };

  const handleConnectToDoctor = () => {
    if (userName === '') {
      alert('Please enter your name');
      return;
    }
    // Handle API call using fetch
    fetch(`${process.env.REACT_APP_SERVER_URL}/api/postDoctorPatientId`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId: myUserId,
        patientName: userName,
      }),
    })
      .then((response) => {
        if (response.ok) {
          alert('Id sent to Doctor successfully!');
        } else {
          alert('Internal Server error');
        }
      })
      .catch(() => {
        alert('Internal Server error');
      });
  };

  return (
    <div className="video-call-wrapper">
      <div className="video-section">
        <video ref={videoRef} autoPlay muted className="video-player" />
        {isCallAccepted && (
          <video ref={userVideoRef} autoPlay className="user-video-player" />
        )}
      </div>

      {!isCallAccepted ? (
        <div className="input-section">
          <input
            type="text"
            placeholder="Enter your name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="user-input"
          />
          <button onClick={handleConnectToDoctor} disabled={!myUserId} className="connect-btn">
            Connect to Doctor
          </button>
          {calling && (
            <button onClick={cancelCall} className="cancel-btn">
              Cancel
            </button>
          )}
        </div>
      ) : (
        <div className="control-buttons">
          <button onClick={LeaveCall} className="leave-call-btn">
            Leave call
          </button>
          <button onClick={ToggleAudio} className="audio-btn">
            {!isAudioMuted ? 'Mute Audio' : 'Unmute Audio'}
          </button>
          <button onClick={ToggleVideo} className="video-btn">
            {!isVideoMuted ? 'Turn Off Video' : 'Turn On Video'}
          </button>
          <button onClick={shareScreen} className="screen-btn">
            Share Screen
          </button>
        </div>
      )}
    </div>
  );
};

export default VideoCall;
