const TOKEN = "f771bcd2-f084-454a-89d8-f41877eceafc";



const url = `http://localhost:3000`;

export async function fetchLaw() {
  try {
    const response = await axios.get(url, {
      headers: {
        "User-Agent": TOKEN,
        "Accept": "*/*",
      },
    });

    console.log("Status:", response.status);
    console.log("Data:", response.data);
  } catch (error) {
    console.error("Error fetching law:", error.message);
  }
}
