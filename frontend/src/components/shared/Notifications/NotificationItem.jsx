import { Button } from '@/components/ui/button'
import { useSession } from '@/contexts/Session/SessionContext'
import api from '@/lib/api'
import { Info, Loader2, Megaphone } from 'lucide-react'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const NotificationItem = ({ notification, setNotifications, setIsOpen }) => {
  const [showFullDescription, setShowFullDescription] = useState(false)
  const [isMarkingAsRead, setIsMarkingAsRead] = useState(false)
  const { sessionData } = useSession();
  const navigate = useNavigate()

  const calculateTimePassed = () => {
    const notificationTime = new Date(notification.created_at);
    const currentTime = new Date();
    const timeDiffMs = currentTime.getTime() - notificationTime.getTime();
    const timeDiffMinutes = timeDiffMs / (1000 * 60);
    const timeDiffHours = timeDiffMs / (1000 * 60 * 60);
    const timeDiffDays = timeDiffMs / (1000 * 60 * 60 * 24);

    if (timeDiffMinutes < 60) {
      return `${Math.floor(timeDiffMinutes)} min ago`;
    } else if (timeDiffHours < 24) {
      return `${Math.floor(timeDiffHours)} hr ago`;
    }
    return `${Math.floor(timeDiffDays)} days ago`;
  };

  async function handleMarkAsReadClick(e) {
    e?.stopPropagation()
    setIsMarkingAsRead(true)
    try {
      await api.put("/notifications/mark-as-read", { notification_id: notification.id }, { withCredentials: true })
      setNotifications((prevNotifications) => prevNotifications.filter((notif) => notif.id !== notification.id))
    } catch {
      console.error("Error updating notification");
    } finally {
      setIsMarkingAsRead(false)
    }
  }

  function notificationRedirect() {
    const { type } = notification
    if (type === "announcement") {
      setIsOpen(false)
      navigate(`/${sessionData.role}/dashboard/announcements`)
      handleMarkAsReadClick()
    }
  }

  return (
    <button
      type="button"
      onClick={notificationRedirect}
      className="flex w-full flex-col gap-4 rounded-[1.5rem] border border-white/10 bg-slate-900/90 px-4 py-4 text-left text-slate-200 transition hover:border-slate-300/20 hover:bg-slate-900"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="mt-1 text-slate-200">
            {notification.type === "announcement" ? (
              <Megaphone width={24} height={24} />
            ) : (
              <Info width={24} height={24} />
            )}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-semibold text-white">{notification.title}</h2>
              <span className="inline-flex rounded-full bg-white/5 px-2 py-0.5 text-xs text-slate-400">
                {calculateTimePassed()}
              </span>
            </div>
            <p className={`mt-2 text-sm leading-6 ${showFullDescription ? "max-h-full" : "max-h-16 overflow-hidden"}`}>
              {notification?.description || "No description available."}
            </p>
          </div>
        </div>
        <Button onClick={handleMarkAsReadClick} disabled={isMarkingAsRead} className="min-w-[9rem] px-4 py-2 text-sm">
          {isMarkingAsRead && <Loader2 className='animate-spin h-4 w-4 mr-2' />}
          Mark as read
        </Button>
      </div>
      {notification?.description?.length > 120 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setShowFullDescription((prev) => !prev);
          }}
          className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 hover:text-slate-100"
        >
          {showFullDescription ? "Show less" : "Show more"}
        </button>
      )}
    </button>
  )
}

export default NotificationItem
