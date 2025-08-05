const VideoInputForm = ({ videoUrl, setVideoUrl }) => {
  return (
    <label>
      <span>Video: </span>
      <input
        type="text"
        name="video"
        value={videoUrl}
        placeholder="Insira a URL"
        onChange={(e) => setVideoUrl(e.target.value)}
      />
    </label>
  );
};

export default VideoInputForm;