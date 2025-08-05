import myVideo from "../assets/tech.mp4";
import './VideoComponts.css'

const VideoComponts = ({ videoUrl = myVideo }) => { // Valor padrão definido
  return (
    <div className="video-wrap">
      <video
        src={videoUrl} 
        autoPlay 
        muted 
        loop 
        className="background-video"
      ></video>
    </div>
  );
};

export default VideoComponts;