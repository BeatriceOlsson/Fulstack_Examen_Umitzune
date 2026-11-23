async function CommunicateBackend({ url, crud = "GET", body }) {
  const backendURL = import.meta.env.VITE_BACKEND_URL;

  try {
    const dataToBackend = {
      method: crud,
      headers: {
        "Content-Type": "application/json",
      },
      //credentials: "include",
    };

    if (crud !== "GET" && body) {
      dataToBackend.body = JSON.stringify(body);
    }

    const respons = await fetch(`${backendURL}${url}`, dataToBackend);
    const data = await respons.json();

    if (!respons.ok) {
      throw new Error(data.error || "Okänt fel uppstog");
    }

    return data;
  } catch (error) {
    console.error("Fel uppstog: ", error);
    throw error;
  }
}

export default CommunicateBackend;
