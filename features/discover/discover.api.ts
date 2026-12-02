import baseApi from "@/store/api/base-api";
import {
  DiscoverOrganizationsResponseDto,
  DiscoverRequestDto,
} from "./discover.interface";

const discoverApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    discoverOrganizations: builder.query<
      DiscoverOrganizationsResponseDto,
      DiscoverRequestDto
    >({
      query: ({ pagination, filter, searchQuery, sortBy, sortOrder }) => {
        const params = new URLSearchParams();
        if (searchQuery) params.append("searchQuery", searchQuery);
        if (sortBy) params.append("sortBy", sortBy);
        if (sortOrder) params.append("sortOrder", sortOrder);
        if (filter?.city) params.append("city", filter.city);
        if (filter?.state) params.append("state", filter.state);
        if (filter?.country) params.append("country", filter.country);
        if (pagination.limit)
          params.append("limit", pagination.limit.toString());
        if (pagination.page) params.append("page", pagination.page.toString());

        return {
          url: "/discover/organization",
          params,
          method: "GET",
        };
      },
    }),
  }),
});

export const { useDiscoverOrganizationsQuery } = discoverApi;

export default discoverApi;
