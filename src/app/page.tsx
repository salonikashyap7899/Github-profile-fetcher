"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// Update the import path if the file exists elsewhere, for example:
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";



function App() {
  const [username, setUsername] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  type GitHubUser = {
    login: string;
    name?: string;
    avatar_url: string;
    bio?: string;
    html_url: string;
    message?: string;
  } | null;

  const [userData, setUserData] = useState<GitHubUser>(null);

  useEffect(() => {
    if (!searchTerm) return;

    fetch(`https://api.github.com/users/${searchTerm}`)
      .then((res) => res.json())
      .then((data) => setUserData(data))
      .catch((err) => console.error("Error fetching user:", err));
  }, [searchTerm]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <Card className="w-full max-w-md shadow-xl border">
        <CardHeader>
          <CardTitle className="text-center text-xl">
            GitHub Profile Finder
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <Input
              placeholder="Enter GitHub username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <Button onClick={() => setSearchTerm(username.trim())}>Search</Button>
          </div>

          {userData && !userData.message && (
            <>
              {/* <Separator className="mb-4" /> */}
              <div className="flex flex-col items-center gap-2">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={userData.avatar_url} alt="avatar" />
                  <AvatarFallback>
                    {userData.name?.[0] ?? userData.login?.[0]}
                  </AvatarFallback>
                </Avatar>
                <h3 className="font-medium text-lg">
                  {userData.name || userData.login}
                </h3>
                <p className="text-sm text-muted-foreground text-center">
                  {userData.bio || "No bio available"}
                </p>
                <a
                  href={userData.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-blue-500 hover:underline"
                >
                  View GitHub Profile →
                </a>
              </div>
            </>
          )}

          {userData && userData.message === "Not Found" && (
            <p className="text-center text-destructive mt-2">User not found.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default App;
