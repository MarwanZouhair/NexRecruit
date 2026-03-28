import { useCallback, useEffect, useState } from "react";

import { Job } from "@/constants/mockData";
import { getJobById } from "@/services/jobs";

type UseJobDetailResult = {
  job: Job | null;
  loading: boolean;
};

export function useJobDetail(jobId?: string): UseJobDetailResult {
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);

  const loadJob = useCallback(async () => {
    const targetId = String(jobId ?? "").trim();

    if (!targetId) {
      setJob(null);
      setLoading(false);
      return;
    }

    setLoading(true);

    try {
      const jobData = await getJobById(targetId);
      setJob(jobData);
    } catch {
      setJob(null);
    } finally {
      setLoading(false);
    }
  }, [jobId]);

  useEffect(() => {
    void loadJob();
  }, [loadJob]);

  return { job, loading };
}
