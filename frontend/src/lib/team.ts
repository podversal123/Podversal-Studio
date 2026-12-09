import type { LanyardMember } from "@/components/ui/team-lanyard-rail";

/**
 * People shown on /team, in this order.
 * Still to come for each person: designation (role), description (bio) and photo.
 * Put photos in public/team/: image is the face crop for the ID card, photo the full 3:4 picture.
 */
/** Designation, photo and description of the people we have them for, by name. */
const DETAILS: Record<string, Pick<Partial<LanyardMember>, "role" | "image" | "photo" | "bio">> = {
  "Deepanshi Paliwal": { role: "Chief Operating Officer", image: "/team/deepanshi-studio-portrait.jpg", photo: "/team/deepanshi-studio.jpg" },
  "Suraj Mandal": { role: "Senior Video Editor", image: "/team/suraj-portrait.jpg", photo: "/team/suraj.jpg" },
  "Kanishka Sharma": { role: "Fashion & Makeup Director", image: "/team/kanishka-portrait.jpg", photo: "/team/kanishka.jpg" },
  "Hanshika Shanvi": { role: "Chief Experience Officer", image: "/team/hanshika-portrait.jpg", photo: "/team/hanshika.jpg" },
  "Abhishek Mishra": { role: "Mobile Application Developer", image: "/team/abhishek-mishra-portrait.jpg", photo: "/team/abhishek-mishra.jpg" },
  "Ritu Mishra": { role: "Social Media Executive", image: "/team/ritu-portrait.jpg", photo: "/team/ritu.jpg" },
  "Alok Sharma": { role: "Facility Manager", image: "/team/alok-portrait.jpg", photo: "/team/alok.jpg" },
  "Shivam Kumar": { role: "Chief Technology Officer", image: "/team/shivam-portrait.jpg", photo: "/team/shivam.jpg" },
  "Nitish Sahay": { role: "Founder", image: "/team/nitish-portrait.jpg", photo: "/team/nitish.jpg" },
  "Sandeep Verma": { role: "Co-Founder", image: "/team/sandeep-portrait.jpg", photo: "/team/sandeep.jpg" },
  "Abhishek Pratap Maurya": { role: "Cinematographer", image: "/team/abhishek-maurya-portrait.jpg", photo: "/team/abhishek-maurya.jpg" },
  "Rohan Mech": { role: "Creative Producer", image: "/team/rohan-portrait.jpg", photo: "/team/rohan.jpg" },
};

const NAMES = [
  "Nitish Sahay",
  "Sandeep Verma",
  "Deepanshi Paliwal",
  "Alok Sharma",
  "Shivam Kumar",
  "Hanshika Shanvi",
  "Abhishek Mishra",
  "Suraj Mandal",
  "Rohan Mech",
  "Kanishka Sharma",
  "Ritu Mishra",
  "Abhishek Pratap Maurya",
];

export const TEAM: LanyardMember[] = NAMES.map((name, i) => ({
  id: name.toLowerCase().split(" ").join("-"),
  name,
  role: "Team Member",
  tone: ((i % 5) + 1) as LanyardMember["tone"],
  ...DETAILS[name],
}));
