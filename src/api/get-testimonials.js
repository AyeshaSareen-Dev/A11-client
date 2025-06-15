export default async function getTestimonials() {
  try {
    const res = await fetch("/testimonials.json");
    if (!res.ok) return undefined;

    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Get testimonials error:", err);
    return undefined;
  }
}
