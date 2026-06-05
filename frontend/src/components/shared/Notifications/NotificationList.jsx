import { Button } from "@/components/ui/button";
import React from "react";
import NotificationItem from "./NotificationItem";
import api from "@/lib/api";
import { toast } from "sonner";

const NotificationList = ({ notifications, setNotifications, setIsOpen }) => {
  async function handleClearAll() {
    const notificationIds = notifications.map((notif) => notif.id);
    if (notificationIds.length === 0) {
      toast.error("No notifications to clear!");
      return;
    }

    try {
      await api.put("/notifications/clear-all", { notificationIds }, { withCredentials: true });
      setNotifications([]);
    } catch {
      console.error("Error updating notifications");
      toast.error("Unable to clear notifications.");
    }
  }

  return (
    <div className="absolute right-6 z-50 w-[28rem] overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/95 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div>
          <p className="text-lg font-semibold text-white">Notifications</p>
          <p className="text-sm text-slate-400">Latest updates and alerts</p>
        </div>
        <Button variant="ghost" className="text-slate-300 hover:text-white" onClick={handleClearAll}>
          Clear all
        </Button>
      </div>
      <div className="max-h-[40rem] overflow-y-auto p-4 space-y-3">
        {notifications.length > 0 ? (
          notifications.map((notif, index) => (
            <NotificationItem
              key={notif.id || index}
              notification={notif}
              setNotifications={setNotifications}
              setIsOpen={setIsOpen}
            />
          ))
        ) : (
          <div className="flex min-h-[10rem] items-center justify-center rounded-[1.5rem] bg-slate-900/80 text-slate-400">
            No new notifications.
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationList;
