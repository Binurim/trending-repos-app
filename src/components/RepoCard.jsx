import { FaStar } from 'react-icons/fa';
import './RepoCard.css';

const RepoCard = ({ repo }) => {
  return (
    <div className="repo-card">
      <h3>{repo.name}</h3>
      <p className="description">{repo.description}</p>
      <div className="repo-footer">
        <div className="user-info">
          <img src={repo.owner.avatar_url} alt="avatar" className="avatar" />
          <span className="username">{repo.owner.login}</span>
        </div>
        <div className="star-info">
          <FaStar className="star-icon" />
          <span className="stars">
            {(repo.stargazers_count / 1000).toFixed(1)}k
          </span>
        </div>
      </div>
    </div>
  );
};

export default RepoCard;
