const BASE_URL = "http://20.244.56.144/evaluation-service/logs";

// Replace this with your actual bearer token
const BEARER_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMjM0MWE0NTM3QGdtcml0LmVkdS5pbiIsImV4cCI6MTc1NzM5OTIyMywiaWF0IjoxNzU3Mzk4MzIzLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZjkzMjYyMDUtZDJmOC00NTFmLWEwZDEtN2VlZjJlM2NmY2YyIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibXlsYXBpbGxpIHNyaXJhbSByYWplc2giLCJzdWIiOiJmYjBlOGE2MS02NDY2LTRlMTEtYTAxNi04MmEwNDg4ZDYxMzUifSwiZW1haWwiOiIyMjM0MWE0NTM3QGdtcml0LmVkdS5pbiIsIm5hbWUiOiJteWxhcGlsbGkgc3JpcmFtIHJhamVzaCIsInJvbGxObyI6IjIyMzQxYTQ1MzciLCJhY2Nlc3NDb2RlIjoiZWV0aE5lIiwiY2xpZW50SUQiOiJmYjBlOGE2MS02NDY2LTRlMTEtYTAxNi04MmEwNDg4ZDYxMzUiLCJjbGllbnRTZWNyZXQiOiJnblpGUmFLS0FOYUZNREtYIn0.iGCCDs9fRsWX2H4q9vodk2iZrKDs_IwwY1JoNy4GLA8";

export async function log(stack, level, pkg, message) {
  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${BEARER_TOKEN}`,
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Log failed:", data);
    } else {
      console.log("Log sent successfully:", data);
    }
  } catch (error) {
    console.error("Error while logging:", error);
  }
}
