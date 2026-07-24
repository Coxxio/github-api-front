import { fetchUser, fetchRepos } from "@/lib/api";
import SearchButton from "@/components/SearchButton";
import Image from "next/image";
import ProfileButton from "./ProfileButton";
import StatCounter from "./StatCounter";
import ReposList from "./ReposList";

export default async function ProfilePage({ username }: { username: string }) {
  const [user, repos] = await Promise.all([fetchUser(username), fetchRepos(username)]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/50">
        <div className="mx-auto max-w-4xl px-6 py-10">
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <Image
              src={user.avatar_url}
              alt={user.login}
              width={128}
              height={128}
              className="rounded-full ring-4 ring-slate-700 animate-fade-in-down"
              style={{ animationDelay: "100ms" }}
              unoptimized
            />
            <div className="text-center sm:text-left">
              <h1 className="text-3xl font-bold animate-fade-in-down" style={{ animationDelay: "200ms" }}>
                {user.name || user.login}
              </h1>
              <p className="text-lg text-slate-400 animate-fade-in-down" style={{ animationDelay: "300ms" }}>
                @{user.login}
              </p>
              {user.bio && (
                <p className="mt-2 max-w-md text-slate-300 animate-fade-in-down" style={{ animationDelay: "400ms" }}>
                  {user.bio}
                </p>
              )}
              <div
                className="mt-2 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500 sm:justify-start animate-fade-in-down"
                style={{ animationDelay: "500ms" }}
              >
                {user.company && <span>{user.company}</span>}
                {user.location && <span>{user.location}</span>}
                {user.blog && (
                  <a href={user.blog} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:underline">
                    {user.blog}
                  </a>
                )}
              </div>
              <div
                className="mt-6 flex gap-3 justify-center sm:justify-start animate-fade-in-down"
                style={{ animationDelay: "600ms" }}
              >
                <ProfileButton url={user.html_url} />
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-8 flex items-center justify-center gap-10 sm:justify-start">
            <div className="animate-fade-in-down" style={{ animationDelay: "700ms" }}>
              <StatCounter value={user.public_repos} label="Repositorios" />
            </div>
            <div className="animate-fade-in-down" style={{ animationDelay: "800ms" }}>
              <StatCounter value={user.followers} label="Followers" />
            </div>
            <div className="animate-fade-in-down" style={{ animationDelay: "900ms" }}>
              <StatCounter value={user.following} label="Following" />
            </div>
            <div className="animate-fade-in-down" style={{ animationDelay: "1000ms" }}>
              <StatCounter value={user.public_gists} label="Gists" />
            </div>
          </div>
        </div>
      </div>

      {/* Repos */}
      <ReposList repos={repos} />

      <SearchButton />
    </div>
  );
}
