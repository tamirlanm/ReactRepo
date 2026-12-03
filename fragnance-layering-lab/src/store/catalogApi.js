import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { fetchFragranceData } from "../services/fragranceService";

export const catalogApi = createApi({
  reducerPath: "catalogApi",
  baseQuery: fakeBaseQuery(),
  endpoints: (builder) => ({
    getFragrances: builder.query({
      async queryFn(path, { signal }) {
        let cached = false;

        try {
          const items = await fetchFragranceData(path, signal, (source) => {
            cached = source === "cache";
          });

          return { data: { items, cached } };
        } catch (error) {
          return {
            error: {
              message: error.message,
              status: error.status ?? null,
              offlineMiss: Boolean(error.offlineMiss),
            },
          };
        }
      },
    }),
  }),
});

export const { useGetFragrancesQuery } = catalogApi;