export default async function getSponsors() {
  try {
    const res = await fetch("/sponsors.json");
    if (!res.ok) return undefined;

    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Get sponsors error:", err);
    return undefined;
  }
}
