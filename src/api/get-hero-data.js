export default async function getHeroData() {
  try {
    const res = await fetch("/hero.json");
    if (!res.ok) return undefined;

    const data = await res.json();
    console.log("Hero data:", data);
    return data;
  } catch (err) {
    console.error("Get hero data error:", err);
    return undefined;
  }
}
