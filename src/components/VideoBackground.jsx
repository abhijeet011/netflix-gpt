import { useSelector } from 'react-redux';
import useMovieTrailer from '../hooks/useMovieTrailer';

const VideoBackground = ({ movieId }) => {
  useMovieTrailer(movieId);
  const trailerId = useSelector((state) => state.movie.trailerVideo);
  console.log(trailerId);
  return (
    <div className="flex flex-col w-full">
      <div>
        <iframe
          className="w-screen aspect-video"
          title="youtube video player"
          src={
            'https://www.youtube.com/embed/' +
            trailerId?.key +
            '?&autoplay=1&mute=1'
          }
          allow="accelerometer; autoplay; clipboard-write ; encrypted-media; gyroscope; picture-in-picture"
        ></iframe>
      </div>
    </div>
  );
};

export default VideoBackground;
