import {
  PaginatedResponse,
  PaginationQueryDto,
} from "@/common/interfaces/pagination.interface";
import { Organization } from "@/components/discover/discover.data";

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

export interface DiscoverOrganizationsResponseDto {
  success: boolean;
  message: string;
  data?: PaginatedResponse<Organization[], "organizations">;
}
