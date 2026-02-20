import api from "@/lib/apiClient";

export const useAcademicYears = () => {
  const getAcademicYears = async (page: number = 1) => {
    try {
      const response = await api.get("/api/academic-years-readonly/", {
        params: { page },
      });
      return response.data;
    } catch (error: any) {
      console.error("Accessing academic year failed:", error.response?.data);
      throw new Error(
        `Accessing academic years failed: ${error.response?.data.detail || error.message}`,
      );
    }
  };

  return { getAcademicYears };
};
