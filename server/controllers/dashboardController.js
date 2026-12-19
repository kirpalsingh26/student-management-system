import * as dashboardService from '../services/dashboardService.js';
import { asyncHandler } from '../utils/errorHandler.js';

export const getStats = asyncHandler(async (req, res) => {
  const data = await dashboardService.getDashboardStats();
  res.json({
    success: true,
    message: 'Dashboard stats retrieved successfully',
    data,
  });
});