import { DEMO_MODE } from "@/constants/demo";
import { Job, mockJobs } from "@/constants/mockData";
import { api } from "@/services/api";

export async function getJobs(): Promise<Job[]> {
  try {
    const { data } = await api.get<Job[]>("/jobs");
    return data;
  } catch (error) {
    if (!DEMO_MODE) {
      throw error;
    }

    return mockJobs;
  }
}

export async function getJobById(id: string): Promise<Job | null> {
  try {
    const { data } = await api.get<Job>(`/jobs/${id}`);
    return data;
  } catch (error) {
    if (!DEMO_MODE) {
      throw error;
    }

    return mockJobs.find((job) => job.id === id) ?? null;
  }
}
