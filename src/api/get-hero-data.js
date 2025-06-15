export default async function getHeroData() {
  try {
    const res = await fetch("/hero.json");
    if (!res.ok) return undefined;

    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Get hero data error:", err);
    return undefined;
  }
}
