import React from 'react';
import { movieList } from '../../constants/constant';

const MovieList = () => {
  return (
    <div className="movieList-container">
      <p className="featured-films">Featured Films</p>
      <ul>
        {movieList.map(({ id, title, year, director, image, alt }) => (
          <li key={id}>
            <p>
              <span>{id}</span>
              &nbsp;
              <span>
                {title}&nbsp;({year}) - {director}
              </span>
            </p>
            <img
              src={image}
              alt={alt}
              className="movieList-img"
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MovieList;
