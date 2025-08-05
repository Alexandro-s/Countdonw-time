import useCountdown from '../hooks/useCountdown';
import Title from '../components/Title';
import Counter from '../components/Counter';
import { Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { CountDownContext } from '../context/CountDownContext';
import myVideo from '../assets/tech.mp4';
import VideoComponts from '../components/VideoComponts';

const Countdown = () => {
  const { event } = useContext(CountDownContext);

  if (!event) return <Navigate to="/" />;

  const eventVideo = event.video || myVideo;
  const [days, hours, minute, second] = useCountdown(event.date);

  return (
    <>
      <VideoComponts videoUrl={eventVideo} />
      <div className="main-content">
        <div className="container">
          <Title title={event.title} eventColor={event.color} />
          <div className="countdown-container">
            <Counter title="Days" number={days} eventColor={event.color} />
            <Counter title="Hours" number={hours} eventColor={event.color} />
            <Counter title="Minutes" number={minute} eventColor={event.color} />
            <Counter title="Seconds" number={second} eventColor={event.color} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Countdown;