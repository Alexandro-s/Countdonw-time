import { useContext, useState } from 'react';
import './Home.css';
import { useNavigate } from 'react-router-dom';
import { CountDownContext } from '../context/CountDownContext';
import VideoInputForm from '../components/VideoInputForm';

const Home = () => {
  const [title, setTitle] = useState();
  const [date, setDate] = useState();
  const [video, setVideo] = useState();
  const [color, setColor] = useState();

  const { setEvent } = useContext(CountDownContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const eventObject = {
      title,
      date,
      video,
      color
    }

    setEvent(eventObject);
    navigate("/countdown");
  };

  return (
    <div className="home">
      <h2>Monte sua contagem regressiva</h2>
      <form className="countdown-form" onSubmit={handleSubmit}>
        <label>
          <span>Title: </span>
          <input
            type="text" 
            name="text"
            placeholder="Digite o titulo do evento"
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>
        <label>
          <span>Event date: </span>
          <input
            type="date"
            name="date"
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </label>
        
        <VideoInputForm videoUrl={video} setVideoUrl={setVideo} />
        
        <label>
          <span>Thema Color</span>
          <input
            type="color"
            name="color"
            onChange={(e) => setColor(e.target.value)}
          />
        </label>
        <input type="submit" value="Submit" />
      </form>      
    </div>
  );
};

export default Home;