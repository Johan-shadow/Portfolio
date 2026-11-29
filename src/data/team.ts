export type TeamResume = {
  name: string;
  role: string;
  /** Public URL of a real PDF placed under public/resumes. */
  file: string;
};

/**
 * Add an entry here after placing the matching PDF in public/resumes.
 * Leave the array empty until real files exist; the Team Resumes tab renders
 * an empty state rather than a broken download link.
 */
export const teamResumes: TeamResume[] = [];
