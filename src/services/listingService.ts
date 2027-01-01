import api from "./api";
import type { Listing } from "../data/listings";

interface ListingsResponse {
  success: boolean;
  count: number;
  data: Listing[];
}

export const fetchListings = async (): Promise<Listing[]> => {
  const response = await api.get<ListingsResponse>("/listings");
  return response.data.data;
};

export const fetchListingById = async (id: number): Promise<Listing> => {
  const response = await api.get<{ success: boolean; data: Listing }>(
    `/listings/${id}`,
  );

  return response.data.data;
};
