import { HomeView } from "../views/home";

export default function HomePage() {
  return <HomeView lang="en" />;
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
