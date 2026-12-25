import { IDoctorData } from "@/types";

const API_BASE = process.env.API_BASE_URL ?? "https://api.cohre.az/api/v1";
const IMAGE_HOST = process.env.IMAGE_HOST ?? "https://api.cohre.az";

function toAbsoluteUrl(path: string | null | undefined): string {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${IMAGE_HOST}${path.startsWith("/") ? "" : "/"}${path}`;
}

/**
 * 404 → null. Digər xətalar atılır: siyahı səhifələri son uğurlu versiyanı
 * saxlayır, detal səhifələri isə 404 yox, 500 qaytarır və Google-un
 * indeksindən silinmir. Yalnız build zamanı API xətası build-i dayandırmır.
 */
async function apiGet<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      next: { revalidate: 300 },
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`API ${path}: ${res.status}`);
    return (await res.json()) as T;
  } catch (error) {
    if (process.env.NEXT_PHASE === "phase-production-build") {
      console.error(`Build zamanı API xətası (${path}):`, error);
      return null;
    }
    throw error;
  }
}

async function apiGetById<T>(resource: string, id: string): Promise<T | null> {
  // "01", "1abc" kimi dublikat və səhv URL-lər 404 olur
  if (!/^[1-9]\d*$/.test(id)) return null;
  return apiGet<T>(`/${resource}/${id}`);
}

// ── Doctors ──────────────────────────────────────────────────────────────────

type DoctorApi = {
  id: number;
  fullName: string | null;
  specialty: string | null;
  imageUrl: string | null;
  experienceYears: number;
  patientsCount: number;
  rating: number;
  shortDescription: string | null;
  description?: string | null;
};

function mapDoctor(d: DoctorApi): IDoctorData {
  return {
    id: d.id,
    name: d.fullName ?? "",
    specialty: d.specialty ?? "",
    image: toAbsoluteUrl(d.imageUrl),
    experience: d.experienceYears,
    patients: d.patientsCount,
    rating: d.rating,
    shortDescription: d.shortDescription ?? "",
    description: d.description ?? "",
  };
}

export async function getDoctors(): Promise<IDoctorData[]> {
  const data = await apiGet<DoctorApi[]>("/doctors");
  return (data ?? []).map(mapDoctor);
}

export async function getDoctorById(id: string): Promise<IDoctorData | null> {
  const data = await apiGetById<DoctorApi>("doctors", id);
  return data && mapDoctor(data);
}

// ── News ─────────────────────────────────────────────────────────────────────

export type NewsItem = {
  id: number;
  title: string;
  date: string;
  mainImageUrl: string;
};

export type NewsDetail = {
  id: number;
  title: string;
  date: string;
  authorName?: string;
  description: string;
  images: { id: number; isMain: boolean; imageUrl: string }[];
};

type NewsListApi = {
  id: number;
  title: string | null;
  publishedDate: string | null;
  mainImageUrl: string | null;
};

type NewsDetailApi = {
  id: number;
  title: string | null;
  publishedDate: string | null;
  authorName?: string | null;
  description: string | null;
  images?: { id: number; isMain: boolean; imageUrl: string | null }[] | null;
};

export async function getNewsList(): Promise<NewsItem[]> {
  const data = await apiGet<NewsListApi[]>("/news");
  return (data ?? []).map((item) => ({
    id: item.id,
    title: item.title ?? "",
    date: item.publishedDate ?? "",
    mainImageUrl: toAbsoluteUrl(item.mainImageUrl),
  }));
}

export async function getNewsById(id: string): Promise<NewsDetail | null> {
  const data = await apiGetById<NewsDetailApi>("news", id);
  if (!data) return null;
  return {
    id: data.id,
    title: data.title ?? "",
    date: data.publishedDate ?? "",
    authorName: data.authorName ?? undefined,
    description: data.description ?? "",
    images: (data.images ?? [])
      .filter((img) => img.imageUrl)
      .map((img) => ({ ...img, imageUrl: toAbsoluteUrl(img.imageUrl) })),
  };
}

// ── Services ─────────────────────────────────────────────────────────────────

export type Service = {
  id: number;
  name: string;
  iconUrl: string;
  listText: string;
};

export type ServiceDetail = {
  id: number;
  name: string;
  imageUrl: string;
  imageAlt: string;
  description: string;
  benefits: string[];
  faq: { question: string; answer: string }[];
};

type Nullable<T> = { [K in keyof T]: K extends "id" ? T[K] : T[K] | null };

export async function getServices(): Promise<Service[]> {
  const data = await apiGet<Nullable<Service>[]>("/services");
  return (data ?? []).map((item) => ({
    id: item.id,
    name: item.name ?? "",
    iconUrl: toAbsoluteUrl(item.iconUrl),
    listText: item.listText ?? "",
  }));
}

export async function getServiceById(id: string): Promise<ServiceDetail | null> {
  const data = await apiGetById<Nullable<ServiceDetail>>("services", id);
  if (!data) return null;
  return {
    id: data.id,
    name: data.name ?? "",
    imageUrl: toAbsoluteUrl(data.imageUrl),
    imageAlt: data.imageAlt ?? "",
    description: data.description ?? "",
    benefits: data.benefits ?? [],
    faq: data.faq ?? [],
  };
}

// ── Home Stats ───────────────────────────────────────────────────────────────

type HomeStatApi = { id: number; countValue: number; labelText: string | null };
export type HomeStat = { id: number; count: number; label: string };

export async function getHomeStats(): Promise<HomeStat[]> {
  const data = await apiGet<HomeStatApi[]>("/home-stats");
  return (data ?? []).map((item) => ({
    id: item.id,
    count: item.countValue,
    label: item.labelText ?? "",
  }));
}

// ── Gallery ──────────────────────────────────────────────────────────────────

export type GalleryImage = { id: number; src: string };
export type GalleryVideo = { id: number; url: string; title: string };

type GalleryImageApi = { id: number; imageUrl: string | null };
type GalleryVideoApi = {
  id: number;
  youtubeUrl: string | null;
  title: string | null;
};

export async function getGalleryImages(): Promise<GalleryImage[]> {
  const data = await apiGet<GalleryImageApi[]>("/gallery/images");
  return (data ?? [])
    .filter((item) => item.imageUrl)
    .map((item) => ({ id: item.id, src: toAbsoluteUrl(item.imageUrl) }));
}

export async function getGalleryVideos(): Promise<GalleryVideo[]> {
  const data = await apiGet<GalleryVideoApi[]>("/gallery/videos");
  return (data ?? [])
    .filter((item) => item.youtubeUrl)
    .map((item) => ({
      id: item.id,
      url: item.youtubeUrl ?? "",
      title: item.title || "Çöhrə Estetik Klinikası videosu",
    }));
}

// ── Contact ──────────────────────────────────────────────────────────────────

export type ContactMessage = {
  fullName: string;
  phone: string;
  email: string | null;
  message: string | null;
};

export async function createContactMessage(body: ContactMessage) {
  const res = await fetch(`${API_BASE}/contact-messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`API /contact-messages: ${res.status}`);
}
