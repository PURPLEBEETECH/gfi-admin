import { apiSlice } from "./apiSlice";

export const applicationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getApplications: builder.query<any[], { jobId?: string } | void>({
      query: (params) => ({
        url: "/applications",
        params: params || {},
      }),
      providesTags: ["Application"],
    }),
    getApplicationById: builder.query<any, string>({
      query: (id) => `/applications/${id}`,
      providesTags: (result, error, id) => [{ type: "Application", id }],
    }),
    submitApplication: builder.mutation<any, any>({
      query: (data) => ({
        url: "/applications",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Application"],
    }),
    updateApplicationStatus: builder.mutation<any, { id: string; status: string }>({
      query: ({ id, status }) => ({
        url: `/applications/${id}/status`,
        method: "PUT",
        body: { status },
      }),
      invalidatesTags: (result, error, { id }) => ["Application", { type: "Application", id }],
    }),
  }),
});

export const {
  useGetApplicationsQuery,
  useGetApplicationByIdQuery,
  useSubmitApplicationMutation,
  useUpdateApplicationStatusMutation,
} = applicationApi;
