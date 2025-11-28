import React, { useEffect, useState } from "react";
import DashBoardLayout from "../components/DashBoardLayout";
import { dashboardStyles as styles } from "../assets/dummystyle";
import { LucideFilePlus, LucideTrash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import moment from "moment";
import { ResumeSummaryCard } from "../components/Cards";
import toast from "react-hot-toast";
import Modal from "../components/Modal";
import CreateResumeForm from "../components/createResumeForm";

const Dashboard = () => {
  const navigate = useNavigate();
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [allResumes, setAllResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [resumeToDelete, setResumeToDelete] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Calculate completion percentage for a resume (kept simple)
  const calculateCompletion = (resume) => {
    let completedFields = 0;
    let totalFields = 0;

    totalFields += 3;
    if (resume.profileInfo?.fullName) completedFields++;
    if (resume.profileInfo?.designation) completedFields++;
    if (resume.profileInfo?.summary) completedFields++;

    totalFields += 2;
    if (resume.contactInfo?.email) completedFields++;
    if (resume.contactInfo?.phone) completedFields++;

    (resume.workExperience || []).forEach((exp) => {
      totalFields += 5;
      if (exp.company) completedFields++;
      if (exp.role) completedFields++;
      if (exp.startDate) completedFields++;
      if (exp.endDate) completedFields++;
      if (exp.description) completedFields++;
    });

    // ...rest omitted for brevity; you can reuse your original implementation
    return totalFields === 0 ? 0 : Math.round((completedFields / totalFields) * 100);
  };

  const fetchAllResumes = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(API_PATHS.RESUME.GET_ALL);
      
      const resumeWithCompletion = (res.data.map((resume) => ({ 
        ...resume,
         completion: calculateCompletion(resume) })));
      setAllResumes(resumeWithCompletion);
    } catch (err) {
      console.error("fetchAllResumes error", err);
      toast.error("Failed to load resumes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllResumes();
  }, []);

  const handleDeleteResume = async () => {
    if (!resumeToDelete) return;
    try {
      await axiosInstance.delete(API_PATHS.RESUME.DELETE(resumeToDelete));
      setAllResumes((prev) => prev.filter((r) => r._id !== resumeToDelete));
      toast.success("Resume deleted");
    } catch (err) {
      console.error("delete error", err);
      toast.error("Delete failed");
    } finally {
      setResumeToDelete(null);
      setShowDeleteConfirm(false);
    }
  };

  

  return (
    <DashBoardLayout>
      <div className={styles.container}>
        <div className={styles.headerWrapper}>
          <div>
            <h1 className={styles.headerTitle}>My Resumes</h1>
            <p className={styles.headerSubtitle}>
              {allResumes.length > 0 ? `You have ${allResumes.length} resumes` : `Start building your professional resume`}
            </p>
          </div>
          <div className="flex gap-4">
            <button className={styles.createButton} onClick={() => setOpenCreateModal(true)}>
              <div className={styles.createButtonOverlay}></div>
              <span className={styles.createButtonContent}>
                Create Now
                <LucideFilePlus className="group-hover:translate-x-1 transition-transform" size={18} />
              </span>
            </button>
          </div>
        </div>
         {/*Loading state */}
        {loading && (
          <div className={styles.spinnerWrapper}>
            <div className={styles.spinner}></div>
          </div>
        )}
       {/*Empty state */}
        {!loading && allResumes.length === 0 && (
          <div className={styles.emptyStateWrapper}>
            <div className={styles.emptyIconWrapper}>
              <LucideFilePlus size={32} className="text-violet-600" />
            </div>
            <h3 className={styles.emptyTitle}>No Resumes Yet</h3>
            <p className={styles.emptyText}>
              You haven't created any resumes yet. Start building your professional resume.
            </p>
            <button className={styles.createButton} onClick={() => setOpenCreateModal(true)}>
              <div className={styles.createButtonOverlay}></div>
              <span className={styles.createButtonContent}>
                Create Your First Resume
                <LucideFilePlus size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        )}
    {/*GRID VIEW */}
        {!loading && allResumes.length > 0 && (
          <div className={styles.grid}>
            <div className={styles.newResumeCard} onClick={() => setOpenCreateModal(true)}>
              <div className={styles.newResumeIcon}>
                <LucideFilePlus size={32} className="text-white" />
              </div>
              <h3 className={styles.newResumeTitle}>Create New Resume</h3>
              <p className={styles.newResumeText}>Start building your career</p>
            </div>

            {allResumes.map((resume) => (
              <ResumeSummaryCard
                key={resume._id}
                imgUrl={resume.thumbnailLink}
                title={resume.title}
                createdAt={resume.createdAt}
                updatedAt={resume.updatedAt}
                onSelect={() => navigate(`/resume/${resume._id}`)}
                onDelete={() => {
                  setResumeToDelete(resume._id);
                  setShowDeleteConfirm(true);
                }}
                completion={resume.completion || 0}
                isPremium={resume.isPremium}
                isNew={moment().diff(moment(resume.createdAt), "days") < 7}
              />
            ))}
          </div>
        )}
      </div>

      {/* Create Modal: pass both onClose and onSuccess */}
      <Modal
  isOpen={openCreateModal}
  onClose={() => setOpenCreateModal(false)}
  hideHeader
  maxWidth="max-w-2xl"
>
  <div className="p-6">
    <div className={styles.modalHeader}>
      <button
        onClick={() => setOpenCreateModal(false)}
        className={styles.modalCloseButton}
      ></button>

      <CreateResumeForm
        onClose={() => setOpenCreateModal(false)} // 👈 added this
        onSuccess={() => {
          setOpenCreateModal(false);
          fetchAllResumes();
        }}
      />
    </div>
  </div>
</Modal>


      {/* Delete Modal omitted for brevity but stays the same */}
      <Modal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        title="Confirm Deletion"
        showActionBtn
        actionBtnText="Delete"
        actionBtnclassName="bg-red-600 hover:bg-red-700"
        onActionClick={handleDeleteResume}
      >
        <div className="p-4">
          <div className="flex flex-col items-center text-center">
            <div className={styles.deleteIconWrapper}>
              <LucideTrash2 className="text-orange-600" size={24} />
            </div>
            <h3 className={styles.deleteTitle}>Delete Resume?</h3>
            <p className={styles.deleteText}>Are you sure you want to delete this resume? This action cannot be undone.</p>
          </div>
        </div>
      </Modal>
    </DashBoardLayout>
  );
};

export default Dashboard;
