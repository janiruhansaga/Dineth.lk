import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

async function createCategory(formData: FormData) {
  "use server";
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  if (name) {
    await prisma.recyclingCategory.create({ data: { name, description } });
    revalidatePath("/admin/items");
  }
}

async function createItem(formData: FormData) {
  "use server";
  const name = formData.get("name") as string;
  const categoryId = formData.get("categoryId") as string;
  if (name && categoryId) {
    await prisma.recyclingItem.create({ data: { name, categoryId } });
    revalidatePath("/admin/items");
  }
}

async function deleteItem(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  if (id) {
    await prisma.recyclingItem.delete({ where: { id } });
    revalidatePath("/admin/items");
  }
}

export default async function ItemsManagement() {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");

  if (!session) redirect("/admin/login");

  const categories = await prisma.recyclingCategory.findMany({
    include: { items: true },
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Manage Recycling Items</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Add Category</h2>
          <form action={createCategory} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Category Name</label>
              <input name="name" required className="w-full border rounded px-3 py-2 bg-transparent dark:border-gray-700" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description (Optional)</label>
              <input name="description" className="w-full border rounded px-3 py-2 bg-transparent dark:border-gray-700" />
            </div>
            <button type="submit" className="bg-primary-600 text-white px-6 py-2 rounded font-medium hover:bg-primary-700">
              Add Category
            </button>
          </form>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Add Item</h2>
          <form action={createItem} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Select Category</label>
              <select name="categoryId" required className="w-full border rounded px-3 py-2 bg-transparent dark:border-gray-700">
                <option value="">-- Choose Category --</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Item Name</label>
              <input name="name" required className="w-full border rounded px-3 py-2 bg-transparent dark:border-gray-700" />
            </div>
            <button type="submit" className="bg-primary-600 text-white px-6 py-2 rounded font-medium hover:bg-primary-700">
              Add Item
            </button>
          </form>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
        <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Current Categories & Items</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div key={cat.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h3 className="font-bold text-lg mb-2">{cat.name}</h3>
              <ul className="space-y-2">
                {cat.items.map(item => (
                  <li key={item.id} className="flex justify-between items-center text-sm bg-gray-50 dark:bg-slate-800 px-3 py-2 rounded">
                    <span>{item.name}</span>
                    <form action={deleteItem}>
                      <input type="hidden" name="id" value={item.id} />
                      <button type="submit" className="text-red-500 hover:text-red-700">&times;</button>
                    </form>
                  </li>
                ))}
                {cat.items.length === 0 && <li className="text-gray-500 text-sm">No items yet</li>}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
