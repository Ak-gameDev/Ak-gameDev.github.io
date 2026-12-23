import { VideoPlayer } from "@/components/media";

import type { ProjectVideo } from "@/types";

import { CaseStudySection } from "./CaseStudySection";

interface ProjectVideosProps {
  videos: readonly ProjectVideo[];
}

export function ProjectVideos({ videos }: ProjectVideosProps) {
  if (videos.length === 0) {
    return null;
  }

  return (
    <CaseStudySection
      id="project-videos"
      title="Gameplay & Videos"
      description="Video demonstrations of the project, its functionality and development work."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {videos.map((video) => (
          <div
            key={video.id}
            className={videos.length === 1 ? "lg:col-span-2" : undefined}
          >
            <VideoPlayer video={video} />
          </div>
        ))}
      </div>
    </CaseStudySection>
  );
}
