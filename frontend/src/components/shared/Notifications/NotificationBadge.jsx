import React from 'react'

const NotificationBadge = ({ count = 0 }) => {
    if (!count) return null;

    const display = count > 9 ? '9+' : String(count);

    return (
        <div className='absolute top-1 -right-0.5 bg-red-600 text-white text-[10px] leading-none font-semibold rounded-full px-1.5 py-0.5 flex items-center justify-center shadow'>
            {display}
        </div>
    )
}

export default NotificationBadge
