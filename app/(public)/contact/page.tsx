import { permanentRedirect } from "next/navigation";

export default async function ContactRedirect({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) value.forEach((entry) => params.append(key, entry));
    else if (value !== undefined) params.set(key, value);
  }
  const suffix = params.toString();
  permanentRedirect(`/assessment${suffix ? `?${suffix}` : ""}`);
}
