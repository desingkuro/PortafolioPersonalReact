import { FaWhatsapp, FaLinkedin, FaGithub, FaInstagram, FaMapMarkerAlt, FaPhone, FaMailBulk } from "react-icons/fa";
import { BiLike } from "react-icons/bi";
import type { SocialMediaProps } from "../components/SocialMedia";
import type { ContactItemProps } from "../components/ContactItem";

const socialMedia: SocialMediaProps[] = [
  {
    url: "https://www.linkedin.com/in/andres-licona-machado/",
    icon: <FaLinkedin color="#0e76a8" />,
    name: "LinkedIn",
  },
  {
    url: "https://github.com/desingkuro",
    icon: <FaGithub color="#333" />,
    name: "GitHub",
  },
  {
    url: "https://www.instagram.com/and_licona/",
    icon: <FaInstagram color="#e1306c" />,
    name: "Instagram",
  },
  {
    url: "https://wa.me/573215082539",
    icon: <FaWhatsapp color="#25D366" />,
    name: "WhatsApp",
  },
];

export const contactItems: ContactItemProps[] = [
  {
    socialMedia: null,
    firstText: "Address",
    secondText: "Barrio Buenos Aires, Santa Marta, Colombia",
    icon: <FaMapMarkerAlt size={30} />,
    index: 0,
  },
  {
    socialMedia: null,
    firstText: "Phone",
    secondText: "+57 321 508 2539",
    icon: <FaPhone size={30} />,
    index: 1,
  },
  {
    socialMedia: null,
    firstText: "Email",
    secondText: "andresmauricio745@gmail.com",
    icon: <FaMailBulk size={30} />,
    index: 2,
  },
  {
    socialMedia,
    firstText: "Follow me",
    icon: <BiLike size={30} />,
    index: 3,
  },
];
