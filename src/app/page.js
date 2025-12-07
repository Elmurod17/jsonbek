import ClientSelect from "@/components/posts/ClientSelect";

export default async function Page({ searchParams }) {
  const params = await searchParams;
  const style = params?.style || "comedy";

  const res = await fetch(`https://jsonbek.uz/api/posts?style=${style}`);
  const posts = await res.json();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold capitalize">{style}</h1>
        <ClientSelect currentStyle={style} />
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2">
        {posts.map(({ id, title, body }) => (
          <div
            key={id}
            className="min-h-[120px] p-6 bg-white rounded-xl shadow-xl"
          >
            <h2 className="text-xl font-semibold">{title}</h2>

            {body && (
              <p className="text-sm mt-3 text-neutral-600  line-clamp-3">
                {body}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
