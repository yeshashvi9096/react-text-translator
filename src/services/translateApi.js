import axios from "axios";

export const translateText = async (text, targetLanguage) => {
  console.log("====== DEBUG ======");
  console.log("KEY:", import.meta.env.VITE_RAPIDAPI_KEY);
  console.log("HOST:", import.meta.env.VITE_RAPIDAPI_HOST);

  const options = {
    method: "POST",
    url: "https://google-translate113.p.rapidapi.com/api/v1/translator/text",
    headers: {
      "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
      "x-rapidapi-host": "google-translate113.p.rapidapi.com",
      "Content-Type": "application/json",
    },
    data: {
      from: "auto",
      to: targetLanguage,
      text,
    },
  };

  try {
    const response = await axios.request(options);

    console.log("SUCCESS:", response.data);

    return response.data.trans;
  } catch (error) {
    console.log("========== ERROR ==========");
    console.log("Status:", error.response?.status);
    console.log("Response:", error.response?.data);
    console.log("Message:", error.message);
    console.log("===========================");

    throw new Error("Translation failed");
  }
};