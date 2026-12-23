export default function HomePage() {
  return (
    <div>
      <title>flag3</title>
      <h1 className="text-4xl font-bold tracking-tight">flag3</h1>
    </div>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
