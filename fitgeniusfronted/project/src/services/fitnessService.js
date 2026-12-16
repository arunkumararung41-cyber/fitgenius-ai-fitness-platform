
import api from "./api";

export const getFitnessSummary = async () => {
    const response = await api.get("/fitness/calculate");
    return response.data;
};

export const getDailyNutrition = async () => {
    const response = await api.get("/food-logs/summary");
    return response.data;
};

export const getUserProfile = async () => {
    const response = await api.get("/profile");
    return response.data;
};
