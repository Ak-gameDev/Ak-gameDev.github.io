import { profile } from "./profile";

export const contact = {
  email: profile.email,
  location: profile.location,

  heading: "Let's Build Something.",

  description:
    "Have an opportunity, a project idea or something you'd like to discuss? Feel free to get in touch.",

  form: {
    provider: "formspree",
    endpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT ?? "",
  },
};
