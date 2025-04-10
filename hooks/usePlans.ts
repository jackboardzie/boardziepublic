import { useState, useEffect } from 'react';
import axios from 'axios';
import ApiService from '@/lib/Service';
import { PlanTypes } from '@/types/Plans';

// Hook for fetching plans
const usePlans = () => {
  const [plans, setPlans] = useState<PlanTypes[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);

        const response = await ApiService.get('/api/plans');
        setPlans(response.data);
        setLoading(false);
      } catch (err: any) {
        console.error('Failed to fetch plans:', err);
        setError(err?.response?.data?.message || 'Something went wrong');
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  return { plans, loading, error };
};

export default usePlans;
