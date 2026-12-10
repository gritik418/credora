import {
  PaginatedResponse,
  PaginationQueryDto,
} from "@/common/interfaces/pagination.interface";
import { Skill } from "../skills/skills.interface";

export interface DiscoverRequestDto {
  searchQuery?: string;
  pagination: PaginationQueryDto;
  filter?: {
    city?: string;
    state?: string;
    country?: string;
  };
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface DiscoveredOrganization {
  id: string;
  name: string;
  description: string;
  city: string;
  state: string;
  country: string;
  isActive: boolean;
  logo: string;
  supportEmail: string;
  website: string;
  slug: string;
}

export interface DiscoverOrganizationsResponseDto {
  success: boolean;
  message: string;
  data?: PaginatedResponse<DiscoveredOrganization[], "organizations">;
}

export interface People {
  id: string;
  name: string;
  email: string;
  avatar: string;
  username: string;
  profile: {
    bio: string;
    headline: string;
    city: string;
    state: string;
    country: string;
    skills: Skill[];
    isOpenToWork: boolean;
    isOpenToCollaborate: boolean;
  };
}

export interface DiscoverPeopleResponseDto {
  success: boolean;
  message: string;
  data?: PaginatedResponse<DiscoveredPersonDto[], "people">;
}

type Location = {
  city?: string;
  state?: string;
  country?: string;
};

export interface DiscoveredPersonDto {
  id: string;
  name: string;
  username: string;
  headline: string;
  location: Location;
  avatar: string;
  initials: string;
  skills: Skill[];
  mutualConnections: DiscoveredConnection[];
  isVerified?: boolean;
}

export interface DiscoveredConnection {
  id: string;
  name: string;
  email: string;
  avatar: string;
  username: string;
  isVerified: boolean;
}
