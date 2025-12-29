import api from "../API/api";

const createContact = async (data) => {
    try {
        const response = await api.post("/api/contacts", data);
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || "Failed to create contact");
    }
};

export default createContact;


