import React from "react";
import type { User } from "../types/user";

interface UserCardProps {
  user: User;
  isExpanded: boolean;
  onToggle: () => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, isExpanded, onToggle }) => {
  return (
    <div className="user-card">
      <img src={user.picture.large} alt={user.name.first} />
      <h3>
        {user.name.first} {user.name.last}
      </h3>
      <button onClick={onToggle}>{isExpanded ? "_" : "+"}</button>

      {isExpanded && (
        <div className="details">
          <p>
            <strong>Email :</strong> {user.email}
          </p>
          <p>
            <strong>Téléphone :</strong> {user.phone}
          </p>
          <p>
            <strong>Pays :</strong> {user.location.country}
          </p>
          <p>
            <strong>Ville :</strong> {user.location.city}
          </p>
        </div>
      )}
    </div>
  );
};

export default UserCard;
