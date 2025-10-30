import React, { useState } from "react";
import "./App.css";
import { useFetchUsers } from "./hooks/useFetchUsers";
import UserCard from "./components/UserCard";
import Pagination from "./components/Pagination";

const App: React.FC = () => {
  const { users, loading, error } = useFetchUsers();
  const [expandedUser, setExpandedUser] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const usersPerPage = 10;

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>{error}</p>;

  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const currentUsers = users.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(users.length / usersPerPage);

  return (
    <div className="App">
      <h1>Liste des Utilisateurs</h1>

      <div className="user-list">
        {currentUsers.map((user, index) => {
          const globalIndex = indexOfFirst + index;
          return (
            <UserCard
              key={user.login.uuid}
              user={user}
              isExpanded={expandedUser === globalIndex}
              onToggle={() =>
                setExpandedUser(
                  expandedUser === globalIndex ? null : globalIndex
                )
              }
            />
          );
        })}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default App;
