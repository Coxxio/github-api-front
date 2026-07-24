import { GithubUser, GithubRepo } from "@/types/github";

const BASE_URL = "https://github-api-back.vercel.app/api/github";

export async function fetchUser(username: string): Promise<GithubUser> {
  const res = await fetch(`${BASE_URL}/${username}`);
  if (!res.ok) throw new Error("Usuario no encontrado");
  return res.json();
}

export async function fetchRepos(username: string): Promise<GithubRepo[]> {
  const res = await fetch(`${BASE_URL}/${username}/repos`);
  if (!res.ok) throw new Error("Error al obtener repositorios");
  return res.json();
}
