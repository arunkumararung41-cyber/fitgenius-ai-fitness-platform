
import api from "./api";

export const getDailyNutrition = async () => {
    const response = await api.get("/food-logs/summary");
    return response.data;
};

export const getTodayFoodLogs = async () => {
    const response = await api.get("/food-logs/today");
    return response.data;
};
