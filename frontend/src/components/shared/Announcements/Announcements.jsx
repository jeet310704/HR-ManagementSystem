import React, { useEffect, useState } from "react";
import AnnouncementsHeader from "./AnnouncementsHeader";
import AnnouncementCard from "./AnnouncementCard";
import api from "@/lib/api";
import { toast } from "sonner";
import SkeletonCard from "@/components/ui/SkeletonCard";
import EmptyState from "@/components/ui/EmptyState";

const Announcements = () => {
  const [allAnnouncements, setAllAnnouncements] = useState([])
  const [refreshData, setRefreshData] = useState(false)
  const [isFetchingAnnouncements, setIsFetchingAnnouncements] = useState(true)
  const [isAdding, setIsAdding] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)


  useEffect(() => {
    const fetchAnnouncements = async () => {
      setIsFetchingAnnouncements(true)
      try {
        const response = await api.get("/announcements/all", { withCredentials: true })
        setAllAnnouncements(response.data.announcements)

      } catch (e) {
        console.error(e);
        toast.error("Error while fetching announcements!")
      }
      finally {
        setIsFetchingAnnouncements(false)
        setRefreshData(false)
      }
    }
    fetchAnnouncements()
  }, [refreshData])

  if (isFetchingAnnouncements) {
    return <SkeletonCard count={3} />
  }

  if (isAdding) {
    return <SkeletonCard count={3} />
  }

  if (isDeleting) {
    return <SkeletonCard count={3} />
  }

  return (
    <div className="content">
      <AnnouncementsHeader setRefreshData={setRefreshData} setIsAdding={setIsAdding} />
      <div className="mt-5 flex flex-col gap-3">
        {allAnnouncements.length > 0 ? (
          allAnnouncements.map((anc, i) => (
            <AnnouncementCard key={i} data={anc} setRefreshData={setRefreshData} setIsDeleting={setIsDeleting} />
          ))
        ) : (
          <EmptyState
            title="No announcements yet"
            description="Add your first announcement so employees stay informed and aligned with HR updates."
          />
        )}
      </div>
    </div>
  );
};

export default Announcements;
