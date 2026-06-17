import React, {
  useEffect,
  useState,
} from "react";

import NotificationCard from "../components/NotificationCard";
import FilterBar from "../components/FilterBar";
import PaginationBar from "../components/PaginationBar";

import {
  getNotifications,
} from "../services/notificationService";

function NotificationsPage() {
  const [notifications, setNotifications] =
    useState([]);

  const [page, setPage] =
    useState(1);

  const [type, setType] =
    useState("");

  useEffect(() => {
    fetchNotifications();
  }, [page, type]);

  const fetchNotifications =
    async () => {
      try {
        const data =
          await getNotifications(
            page,
            10,
            type
          );

        setNotifications(
          data.notifications || []
        );
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <div
      style={{
        padding: "20px",
      }}
    >
      <h1>
        Notifications
      </h1>

      <FilterBar
        type={type}
        setType={setType}
      />

      <br />

      {notifications.map(
        (notification) => (
          <NotificationCard
            key={notification.ID}
            notification={
              notification
            }
          />
        )
      )}

      <PaginationBar
        page={page}
        setPage={setPage}
      />
    </div>
  );
}

export default NotificationsPage;