import type { LandingContent } from "@/lib/page-content";
import sportsTeamManagementSoftwareDevelopment from "@/content/pages/sports-team-management-software-development.json";
import sportsEventManagementSoftwareDevelopment from "@/content/pages/sports-event-management-software-development.json";
import sportsPerformanceTrackingSoftwareDevelopment from "@/content/pages/sports-performance-tracking-software-development.json";
import sportsCoachingSoftwareDevelopment from "@/content/pages/sports-coaching-software-development.json";
import sportsMarketplaceDevelopment from "@/content/pages/sports-marketplace-development.json";
import sportsRecruitmentPlatformDevelopment from "@/content/pages/sports-recruitment-platform-development.json";
import sportsFanEngagementPlatformDevelopment from "@/content/pages/sports-fan-engagement-platform-development.json";
import sportsTicketingSoftwareDevelopment from "@/content/pages/sports-ticketing-software-development.json";
import sportsStreamingPlatformDevelopment from "@/content/pages/sports-streaming-platform-development.json";
import sportsMobileAppDevelopment from "@/content/pages/sports-mobile-app-development.json";
import athleteSponsorshipPlatformDevelopment from "@/content/pages/athlete-sponsorship-platform-development.json";
import sportsScoringSoftwareDevelopment from "@/content/pages/sports-scoring-software-development.json";
import liveSportsScoringPlatformDevelopment from "@/content/pages/live-sports-scoring-platform-development.json";
import sportsStatisticsPlatformDevelopment from "@/content/pages/sports-statistics-platform-development.json";
import fantasySportsPlatformDevelopment from "@/content/pages/fantasy-sports-platform-development.json";
import sportsDataManagementSoftwareDevelopment from "@/content/pages/sports-data-management-software-development.json";
import sportsSchedulingSoftwareDevelopment from "@/content/pages/sports-scheduling-software-development.json";
import sportsVenueManagementSoftwareDevelopment from "@/content/pages/sports-venue-management-software-development.json";
import sportsCrmDevelopment from "@/content/pages/sports-crm-development.json";
import nilPlatformDevelopment from "@/content/pages/nil-platform-development.json";
import nilManagementSoftwareDevelopment from "@/content/pages/nil-management-software-development.json";
import sportsRegistrationPlatformDevelopment from "@/content/pages/sports-registration-platform-development.json";
import sportsCommunityPlatformDevelopment from "@/content/pages/sports-community-platform-development.json";
import hireSportsSoftwareDevelopers from "@/content/pages/hire-sports-software-developers.json";
import hireSportsAppDevelopers from "@/content/pages/hire-sports-app-developers.json";
import hireSportsWebDevelopers from "@/content/pages/hire-sports-web-developers.json";
import hireSportsBackendDevelopers from "@/content/pages/hire-sports-backend-developers.json";
import hireSportsFrontendDevelopers from "@/content/pages/hire-sports-frontend-developers.json";
import hireSportsReactjsDevelopers from "@/content/pages/hire-sports-reactjs-developers.json";
import hireSportsMobileAppDevelopers from "@/content/pages/hire-sports-mobile-app-developers.json";
import hireSportsFullStackDevelopers from "@/content/pages/hire-sports-full-stack-developers.json";
import hireSportsSoftwareDevelopmentTeam from "@/content/pages/hire-sports-software-development-team.json";

/** Page content of the pages in src/content/sports-pages.json, by slug. */
export const sportsPageContent: Record<string, LandingContent> = Object.fromEntries(
  [
    sportsTeamManagementSoftwareDevelopment,
    sportsEventManagementSoftwareDevelopment,
    sportsPerformanceTrackingSoftwareDevelopment,
    sportsCoachingSoftwareDevelopment,
    sportsMarketplaceDevelopment,
    sportsRecruitmentPlatformDevelopment,
    sportsFanEngagementPlatformDevelopment,
    sportsTicketingSoftwareDevelopment,
    sportsStreamingPlatformDevelopment,
    sportsMobileAppDevelopment,
    athleteSponsorshipPlatformDevelopment,
    sportsScoringSoftwareDevelopment,
    liveSportsScoringPlatformDevelopment,
    sportsStatisticsPlatformDevelopment,
    fantasySportsPlatformDevelopment,
    sportsDataManagementSoftwareDevelopment,
    sportsSchedulingSoftwareDevelopment,
    sportsVenueManagementSoftwareDevelopment,
    sportsCrmDevelopment,
    nilPlatformDevelopment,
    nilManagementSoftwareDevelopment,
    sportsRegistrationPlatformDevelopment,
    sportsCommunityPlatformDevelopment,
    hireSportsSoftwareDevelopers,
    hireSportsAppDevelopers,
    hireSportsWebDevelopers,
    hireSportsBackendDevelopers,
    hireSportsFrontendDevelopers,
    hireSportsReactjsDevelopers,
    hireSportsMobileAppDevelopers,
    hireSportsFullStackDevelopers,
    hireSportsSoftwareDevelopmentTeam,
  ].map((content) => [content.path.slice(1), content as LandingContent]),
);
