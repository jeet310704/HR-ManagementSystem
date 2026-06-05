import { Bell } from 'lucide-react'
import React, { forwardRef } from 'react'
import NotificationBadge from './NotificationBadge'

const NotificationButton = forwardRef(({ setIsOpen, notifications }, ref) => {
  return (
    <div className='relative'>
      <button
        ref={ref}
        type='button'
        onClick={() => setIsOpen((prev) => !prev)}
        className='relative inline-flex h-12 w-12 items-center justify-center rounded-3xl border border-white/10 bg-slate-950/90 text-slate-100 shadow-lg shadow-slate-950/20 transition hover:bg-slate-900'
      >
        <Bell width={22} height={22} />
        {notifications.length > 0 && <NotificationBadge count={notifications.length} />}
      </button>
    </div>
  )
});

export default NotificationButton
