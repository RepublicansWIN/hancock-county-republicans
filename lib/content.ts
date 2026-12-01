import siteData from '@/content/site.json';
import homeData from '@/content/home.json';
import aboutData from '@/content/about.json';
import candidatesData from '@/content/candidates.json';
import districtsData from '@/content/districts.json';
import eventsData from '@/content/events.json';
import galleryData from '@/content/gallery.json';
import volunteerData from '@/content/volunteer.json';
import contactData from '@/content/contact.json';

// JSON content changes shape when editors remove optional fields or empty a list.
// Give the renderer stable types and safe defaults independent of today's data.
function defaults<T extends object>(value: unknown, fallback: T): T {
  return { ...fallback, ...(value && typeof value === 'object' && !Array.isArray(value) ? value : {}) } as T;
}
function list<T extends object>(value: unknown, fallback: T): T[] {
  return Array.isArray(value) ? value.map(item => defaults(item, fallback)) : [];
}
const valueDefault = { title: '', description: '' };
export const site = defaults(siteData, { organization: '', shortName: '', location: '', email: '', phone: '', mailingAddress: '', facebook: '', facebookFeedEnabled: true, donateUrl: '', paypalHostedButtonId: '', donateEnabled: true, disclaimer: '' });
export const home = defaults(homeData, { eyebrow: '', headline: '', headlineAccent: '', introduction: '', heroImage: '', missionEyebrow: '', missionHeadline: '', missionText: '' });
const aboutBase = defaults(aboutData, { eyebrow: '', headline: '', introduction: '', missionTitle: '', missionText: '', valuesTitle: '', values: [] as typeof valueDefault[] });
export const about = { ...aboutBase, values: list(aboutBase.values, valueDefault) };
export const candidates = list(candidatesData, { name: '', party: 'Republican', office: '', district: '', residence: '', photo: '', photoPosition: 'center', summary: '', bio: '', priorities: [] as string[], website: '', email: '', facebook: '', featured: false, active: true });
export const districts = list(districtsData, { office: '', district: '', hancockCommunities: [] as string[], otherCommunities: [] as string[] });
export const events = list(eventsData, { title: '', date: '', time: '', location: '', description: '', link: '', featured: false, active: true });
const photoDefault = { image: '', title: '', caption: '', date: '', credit: '', altText: '', active: true };
const galleryBase = defaults(galleryData, { eyebrow: '', headline: '', introduction: '', photos: [] as typeof photoDefault[] });
export const gallery = { ...galleryBase, photos: list(galleryBase.photos, photoDefault) };
const volunteerBase = defaults(volunteerData, { eyebrow: '', headline: '', introduction: '', opportunities: [] as typeof valueDefault[] });
export const volunteer = { ...volunteerBase, opportunities: list(volunteerBase.opportunities, valueDefault) };
export const contact = defaults(contactData, { eyebrow: '', headline: '', introduction: '', responseNote: '' });
