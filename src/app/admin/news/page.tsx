import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

async function createNews(formData: FormData) {
  "use server";
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const content = formData.get("content") as string;
  const image = formData.get("image") as string;
  
  if (title && description && content) {
    await prisma.news.create({
      data: { title, description, content, image: image || null }
    });
    revalidatePath("/admin/news");
  }
}

async function deleteNews(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  
  if (id) {
    await prisma.news.delete({ where: { id } });
    revalidatePath("/admin/news");
  }
}

export default async function NewsManagement() {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");

  if (!session) redirect("/admin/login");

  const newsList = await prisma.news.findMany({
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Manage News</h1>
      </div>

      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Add New Article</h2>
        <form action={createNews} className="space-y-4 max-w-2xl">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input name="title" required className="w-full border rounded px-3 py-2 bg-transparent dark:border-gray-700" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Image URL (Optional)</label>
            <input name="image" className="w-full border rounded px-3 py-2 bg-transparent dark:border-gray-700" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Short Description (Excerpt)</label>
            <textarea name="description" required rows={2} className="w-full border rounded px-3 py-2 bg-transparent dark:border-gray-700"></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Full Content</label>
            <textarea name="content" required rows={5} className="w-full border rounded px-3 py-2 bg-transparent dark:border-gray-700"></textarea>
          </div>
          <button type="submit" className="bg-primary-600 text-white px-6 py-2 rounded font-medium hover:bg-primary-700">
            Publish News
          </button>
        </form>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 dark:bg-slate-950/50">
            <tr>
              <th className="px-6 py-4 font-medium">Title</th>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {newsList.map((news) => (
              <tr key={news.id}>
                <td className="px-6 py-4 font-medium">{news.title}</td>
                <td className="px-6 py-4 text-sm">{news.createdAt.toLocaleDateString()}</td>
                <td className="px-6 py-4">
                  <form action={deleteNews}>
                    <input type="hidden" name="id" value={news.id} />
                    <button type="submit" className="text-red-600 hover:text-red-800 text-sm font-medium">Delete</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
