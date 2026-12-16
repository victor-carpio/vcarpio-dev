import { profile } from "../data/views";
export const prerender = true;
export const GET = () => Response.json(profile);
