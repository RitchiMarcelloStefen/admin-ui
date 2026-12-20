import axios from "axios";

const API_URL = "https://jwt-auth-eight-neon.vercel.app";

export const goalService = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(`${API_URL}/goals`, {
      headers: {
        Authorization: `Bearer ${token}`,
      }, 
    });
    const goal = response.data.data[0];
    if (!goal) {
      return null;
    }

    return {
      id: goal.id,
      targetAmount: goal.target_amount,
      presentAmount: goal.present_amount,
      month: goal.month,
      year: goal.year,
    };
  } catch (error) {
    throw {
      status: error.response?.status,
      msg: error.response?.data?.msg,
    };
  }
};